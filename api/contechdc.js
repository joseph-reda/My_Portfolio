// Public ContechDC demo API, served from the portfolio's Vercel project.
//
// The real ContechDC backend (vendored in /contechdc-demo, no npm dependencies)
// runs inside this function against a copy of a seeded SQLite database that
// holds only invented sample data. Requests arrive through the rewrite
// /contechdc/api/:path* -> /api/contechdc?__p=:path* (see vercel.json) and are
// proxied to the backend listening on a loopback port inside the instance.
//
// Serverless instances do not share disk, so:
// - each instance starts from the same seed file and resets to it every few hours;
// - the three demo accounts get a fixed session token per user, re-created on
//   every instance, so a sign-in survives being routed to another instance;
// - changes made in the demo (new requests, edits) stay on one instance and are
//   wiped by the next reset. The sign-in page says so.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const demoRoot = path.resolve(here, "..", "contechdc-demo");
const seedFile = path.join(demoRoot, "data", "demo.sqlite");
const liveFile = path.join(os.tmpdir(), "contechdc-demo.sqlite");
const RESET_AFTER_MS = 6 * 60 * 60 * 1000;
const SESSION_COOKIE = "contech_session";
const DEMO_USERS = ["admin.demo", "dc.demo", "engineer.demo"];
const DEMO_PASSWORD = "Demo@2026";

for (const suffix of ["", "-wal", "-shm"]) fs.rmSync(`${liveFile}${suffix}`, { force: true });
fs.copyFileSync(seedFile, liveFile);
process.env.DATABASE_FILE = liveFile;
process.env.NODE_ENV = "production";
process.env.INITIAL_ADMIN_PASSWORD = DEMO_PASSWORD;
process.env.WORD_TEMPLATE_DIR = path.join(demoRoot, "Files");
process.env.EXCEL_FILES_DIR = path.join(demoRoot, "data", "excel");

const { app } = await import("../contechdc-demo/backend/server.js");
const { db } = await import("../contechdc-demo/backend/db.js");

let lastReset = Date.now();

function demoToken(username) {
  return crypto.createHash("sha256").update(`contechdc-public-demo:${username}`).digest("base64url");
}
function tokenHash(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function ensureDemoSessions() {
  const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const created = new Date().toISOString();
  const upsert = db.prepare(`INSERT INTO sessions (token_hash, username, expires_at, created_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(token_hash) DO UPDATE SET expires_at = excluded.expires_at`);
  for (const username of DEMO_USERS) upsert.run(tokenHash(demoToken(username)), username, expires, created);
}

// Puts the database back to the seed without closing the backend's handle.
function resetToSeed() {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all()
    .map((row) => row.name);
  db.exec(`ATTACH DATABASE '${seedFile.replaceAll("'", "''")}' AS seed`);
  db.exec("PRAGMA foreign_keys = OFF");
  try {
    db.exec("BEGIN");
    for (const table of tables) {
      db.exec(`DELETE FROM main."${table}"`);
      db.exec(`INSERT INTO main."${table}" SELECT * FROM seed."${table}"`);
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  } finally {
    db.exec("DETACH DATABASE seed");
    db.exec("PRAGMA foreign_keys = ON");
  }
  lastReset = Date.now();
}

const server = app.listen(0, "127.0.0.1");
const ready = new Promise((resolve) => server.once("listening", resolve));

// Kept out of the demo: changing accounts (anyone could lock the demo users out)
// and deleting projects.
function blocked(method, apiPath) {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(method) && /^\/users(\/|$)/.test(apiPath)) return true;
  if (method === "DELETE" && /^\/projects\//.test(apiPath)) return true;
  return false;
}

async function readBody(req) {
  if (req.method === "GET" || req.method === "HEAD") return undefined;
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body) || typeof req.body === "string") return req.body;
    return JSON.stringify(req.body);
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

function cookieValue(header, name) {
  const match = String(header || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : "";
}

export default async function handler(req, res) {
  await ready;
  if (Date.now() - lastReset > RESET_AFTER_MS) resetToSeed();
  ensureDemoSessions();

  const incoming = new URL(req.url, "http://localhost");
  const apiPath = `/${String(incoming.searchParams.get("__p") || "").replace(/^\/+/, "")}`;
  incoming.searchParams.delete("__p");
  const query = incoming.searchParams.toString();

  res.setHeader("X-Robots-Tag", "noindex");
  if (blocked(req.method, apiPath)) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "This action is turned off in the public demo." }));
    return;
  }

  const headers = {};
  for (const name of ["content-type", "accept", "authorization", "cookie", "user-agent"]) {
    if (req.headers[name]) headers[name] = req.headers[name];
  }
  headers["x-forwarded-proto"] = "https";

  const body = await readBody(req);
  const target = `http://127.0.0.1:${server.address().port}/api${apiPath}${query ? `?${query}` : ""}`;
  const upstream = await fetch(target, { method: req.method, headers, body, redirect: "manual" });

  res.statusCode = upstream.status;
  upstream.headers.forEach((value, name) => {
    if (["set-cookie", "content-length", "content-encoding", "transfer-encoding", "connection"].includes(name)) return;
    res.setHeader(name, value);
  });

  let cookies = upstream.headers.getSetCookie();
  // A demo sign-in gets the shared per-user token, valid on every instance.
  if (req.method === "POST" && apiPath === "/login" && upstream.ok) {
    let username = "";
    try { username = JSON.parse(Buffer.isBuffer(body) ? body.toString("utf8") : body || "{}").username; } catch { /* ignore */ }
    username = String(username || "").trim().toLowerCase();
    if (DEMO_USERS.includes(username)) {
      const issued = cookieValue(cookies.join("; "), SESSION_COOKIE);
      if (issued) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash(issued));
      const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();
      cookies = [`${SESSION_COOKIE}=${demoToken(username)}; Path=/; Expires=${expires}; HttpOnly; SameSite=Lax; Secure`];
    }
  }
  if (cookies.length) res.setHeader("Set-Cookie", cookies);

  let payload = Buffer.from(await upstream.arrayBuffer());
  // System information and the Excel file list name server paths; keep them private.
  if (upstream.ok && (apiPath === "/admin/system-info" || apiPath === "/excel-files")) {
    const info = JSON.parse(payload.toString("utf8"));
    if ("databasePath" in info) info.databasePath = "Public demo copy (resets on its own)";
    if ("directory" in info) info.directory = "Public demo (no Excel files)";
    payload = Buffer.from(JSON.stringify(info));
  }
  res.setHeader("Content-Length", payload.length);
  res.end(payload);
}
