import { isSerialOrderedRecord, serialRequestType } from "./serialOrdering.js";

// Cover name / document number used on the exported Word cover and in the
// downloaded file name:  BADYA-CON-{PROJECT}-{TYPE}-{DEPARTMENT}-{NNNN}-{REVISION}
export const COVER_PREFIX = "BADYA-CON";
// Revision written at the end of the cover name when a record has none: 0.
export const REVISION = 0;

/**
 * The "IR Revision Number" the engineer types: a whole number, 0 or more.
 * Returns that number, or null when the value is not one. Never derived from
 * the serial number.
 */
export function parseRevision(value) {
  if (typeof value === "number") return Number.isSafeInteger(value) && value >= 0 ? value : null;
  const text = String(value ?? "").trim();
  return /^\d{1,9}$/.test(text) ? Number(text) : null;
}

/** The revision stored on a record (property `revision`), 0 when it has none. */
export function revisionOf(item) {
  return parseRevision(item?.revision) ?? REVISION;
}
// Serial numbers are zero-padded to this many digits and never truncated.
export const SERIAL_DIGITS = 4;

// Characters that are not allowed in Windows / macOS file names, plus controls.
// eslint-disable-next-line no-control-regex
const ILLEGAL_FILE_CHARACTERS = /[\\/:*?"<>|\u0000-\u001f\u007f]/g;

export function sanitizeNamePart(value, fallback) {
  const cleaned = String(value ?? "")
    .replace(ILLEGAL_FILE_CHARACTERS, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .toUpperCase();
  return cleaned || fallback;
}

export function departmentNameForCover(value) {
  const raw = String(value ?? "").trim();
  // Civil / structural work is numbered under the ST discipline code.
  if (!raw || /^(st|civil|structural|structure)$/i.test(raw)) return "ST";
  return sanitizeNamePart(raw, "ST");
}

export function formatSerialNumber(serial) {
  const value = Number(serial);
  if (!Number.isSafeInteger(value) || value < 0) return "";
  return String(value).padStart(SERIAL_DIGITS, "0");
}

function serialOf(item) {
  const direct = Number(item?.serialNumber);
  if (Number.isSafeInteger(direct) && direct >= 1) return direct;
  const fromNumber = /(\d+)(?:-\d+)?$/.exec(String(item?.irNo || ""));
  return fromNumber ? Number(fromNumber[1]) : NaN;
}

/**
 * Builds the cover name for an IR, CPR or TR. The revision is the record's own
 * "IR Revision Number" (the serial number is never used for it). Returns an empty string for
 * records that do not use this format (shop drawings, revisions, PPIR) or when
 * no serial number can be found, so callers can fall back to the stored number.
 */
export function coverName(item, revision = revisionOf(item)) {
  if (!item || !isSerialOrderedRecord(item)) return "";
  const type = serialRequestType(item);
  const serial = formatSerialNumber(serialOf(item));
  if (!serial) return "";
  return [
    COVER_PREFIX,
    sanitizeNamePart(item.project, "PROJECT"),
    type,
    departmentNameForCover(item.department),
    serial,
    String(revision), // the entered number: 0, 1, 2 … (not zero-padded)
  ].join("-");
}

/** Cover name when the record uses the format, otherwise the stored number. */
export function documentFileBase(item) {
  return coverName(item)
    || String(item?.irNo || item?.revNo || item?.sdNo || "").replace(ILLEGAL_FILE_CHARACTERS, "-").trim();
}
