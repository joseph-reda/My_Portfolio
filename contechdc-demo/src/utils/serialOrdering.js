const SERIAL_REQUEST_TYPES = ["IR", "CPR", "TR"];

function compareText(left, right) {
  const a = String(left || "");
  const b = String(right || "");
  return a < b ? -1 : a > b ? 1 : 0;
}

function timestampValue(value, missingValue) {
  const timestamp = Date.parse(value || "");
  return Number.isFinite(timestamp) ? timestamp : missingValue;
}

export function serialRequestType(item) {
  return String(item?.requestType || (item?.isCPR ? "CPR" : "IR")).toUpperCase();
}

export function isSerialOrderedRecord(item) {
  return !item?.isRevision && !item?.sdNo && SERIAL_REQUEST_TYPES.includes(serialRequestType(item));
}

export function serialPriorityScopeKey(item) {
  return JSON.stringify([String(item?.project || ""), serialRequestType(item), Number(item?.serialNumber)]);
}

export function compareSerialWithinScope(left, right) {
  const leftSerial = Number(left?.serialNumber);
  const rightSerial = Number(right?.serialNumber);
  const serialOrder = (Number.isSafeInteger(leftSerial) && leftSerial >= 1 ? leftSerial : Number.POSITIVE_INFINITY)
    - (Number.isSafeInteger(rightSerial) && rightSerial >= 1 ? rightSerial : Number.POSITIVE_INFINITY);
  if (serialOrder) return serialOrder;

  const priorityOrder = Number(Boolean(right?.serialOrderPriority)) - Number(Boolean(left?.serialOrderPriority));
  if (priorityOrder) return priorityOrder;

  const createdOrder = timestampValue(left?.createdAt, Number.POSITIVE_INFINITY)
    - timestampValue(right?.createdAt, Number.POSITIVE_INFINITY);
  if (createdOrder) return createdOrder;

  return compareText(left?.id || left?.uniqueId, right?.id || right?.uniqueId);
}

// Order of the rows inside one table, chosen with the "Oldest first / Newest first" button.
export const SORT_OLDEST = "oldest";
export const SORT_NEWEST = "newest";
export const DEFAULT_SORT_ORDER = SORT_OLDEST; // the lists were always serial (oldest) first

export const normalizeSortOrder = (value) => (value === SORT_NEWEST ? SORT_NEWEST : DEFAULT_SORT_ORDER);

/**
 * Oldest-first order by creation date (`createdAt`). A record with no usable
 * creation date falls back to its serial number and is placed before the dated
 * ones (a legacy record is older than anything stamped). Ties keep the
 * established serial / id order, so equal rows never swap between loads.
 */
export function compareByCreation(left, right) {
  const leftTime = Date.parse(left?.createdAt || "");
  const rightTime = Date.parse(right?.createdAt || "");
  const leftDated = Number.isFinite(leftTime);
  const rightDated = Number.isFinite(rightTime);
  if (leftDated !== rightDated) return leftDated ? 1 : -1;
  if (leftDated && leftTime !== rightTime) return leftTime - rightTime;
  return compareSerialWithinScope(left, right);
}

/** Comparator for rows inside one table: oldest first, or exactly the reverse. */
export function comparatorForSortOrder(order) {
  return normalizeSortOrder(order) === SORT_NEWEST
    ? (left, right) => compareByCreation(right, left)
    : compareByCreation;
}

/**
 * Project and type stay in their usual order; only the rows inside each
 * project + type run are ordered by `order`. Used by the flat "My records" list.
 */
export function compareSerialRecordsByOrder(order) {
  const within = comparatorForSortOrder(order);
  return (left, right) => compareSerialRecordsHead(left, right) || within(left, right);
}

function compareSerialRecordsHead(left, right) {
  const projectOrder = compareText(left?.project, right?.project);
  if (projectOrder) return projectOrder;
  const leftType = serialRequestType(left);
  const rightType = serialRequestType(right);
  const leftRank = SERIAL_REQUEST_TYPES.indexOf(leftType);
  const rightRank = SERIAL_REQUEST_TYPES.indexOf(rightType);
  return (leftRank < 0 ? SERIAL_REQUEST_TYPES.length : leftRank)
    - (rightRank < 0 ? SERIAL_REQUEST_TYPES.length : rightRank)
    || compareText(leftType, rightType);
}

export function compareSerialRecords(left, right) {
  return compareSerialRecordsHead(left, right) || compareSerialWithinScope(left, right);
}

export function sortSerialRecords(records) {
  return [...records].sort(compareSerialRecords);
}
