#!/usr/bin/env node
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";

const args = process.argv.slice(2);
let dir = "dist";
let listen = `tcp://0.0.0.0:${process.env.PORT || 3000}`;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "-l" || args[i] === "--listen") listen = args[++i];
  else if (!args[i].startsWith("-")) dir = args[i];
}
const root = resolve(dir);
const { hostname, port } = new URL(listen.replace(/^tcp:/, "http:"));

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".pdf": "application/pdf",
};
const text = new Set([".html", ".js", ".css", ".json", ".svg", ".xml", ".txt"]);
const packed = new Map();

const headers = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000",
};

function find(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, clean);
  if (!base.startsWith(root)) return null;
  for (const file of [base, join(base, "index.html"), `${base.replace(/\/$/, "")}.html`]) {
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

function send(req, res, file, status = 200) {
  const ext = extname(file);
  const cache = file.includes(`${root}/assets/`)
    ? "public, max-age=31536000, immutable"
    : ext === ".html"
      ? "no-cache"
      : "public, max-age=86400";
  res.setHeader("Content-Type", types[ext] || "application/octet-stream");
  res.setHeader("Cache-Control", cache);
  res.setHeader("Vary", "Accept-Encoding");
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  const accept = String(req.headers["accept-encoding"] || "");
  const encoding = text.has(ext) ? (accept.includes("br") ? "br" : accept.includes("gzip") ? "gzip" : "") : "";
  res.statusCode = status;
  if (encoding) {
    const key = `${encoding}:${file}`;
    if (!packed.has(key)) {
      const raw = readFileSync(file);
      packed.set(key, encoding === "br" ? brotliCompressSync(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }) : gzipSync(raw, { level: 9 }));
    }
    const body = packed.get(key);
    res.setHeader("Content-Encoding", encoding);
    res.setHeader("Content-Length", body.length);
    res.end(req.method === "HEAD" ? undefined : body);
    return;
  }
  const size = statSync(file).size;
  res.setHeader("Accept-Ranges", "bytes");
  const range = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ""));
  if (range && status === 200 && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      res.statusCode = 416;
      res.setHeader("Content-Range", `bytes */${size}`);
      res.end();
      return;
    }
    res.statusCode = 206;
    res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
    res.setHeader("Content-Length", end - start + 1);
    if (req.method === "HEAD") res.end();
    else createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.setHeader("Content-Length", size);
  if (req.method === "HEAD") res.end();
  else createReadStream(file).pipe(res);
}

createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.statusCode = 405;
    res.end();
    return;
  }
  let pathname = "/";
  try {
    pathname = new URL(req.url || "/", "http://x").pathname;
  } catch {}
  if (pathname.length > 1 && pathname.endsWith("/")) {
    res.statusCode = 301;
    res.setHeader("Location", (pathname.replace(/\/+$/, "") || "/") + (req.url?.includes("?") ? req.url.slice(req.url.indexOf("?")) : ""));
    res.end();
    return;
  }
  let lang = "";
  try {
    lang = new URL(req.url || "/", "http://x").searchParams.get("lang") || "";
  } catch {}
  const found = find(pathname);
  const english = lang === "en" && found && found.endsWith("index.html") ? found.replace(/index\.html$/, "index.en.html") : "";
  const file = english && existsSync(english) ? english : found;
  if (file) send(req, res, file);
  else if (extname(pathname)) {
    res.statusCode = 404;
    res.end("Not found");
  } else send(req, res, join(root, "index.html"), 404);
}).listen(Number(port), hostname, () => console.log(`serving ${root} on ${hostname}:${port}`));
