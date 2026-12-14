import { randomUUID } from "node:crypto";
import config from "../src/posthog.json" with { type: "json" };

const services = new Set(["Strategy", "Design", "Development", "Solutions", "Not sure"]);
const limits = { name: 90, email: 254, summary: 1200, timeline: 120, budget: 90, references: 500 };

function inquiry(data) {
  if (data?.collection !== true || data.transfer !== true) return;
  const types = data.type;
  if (!Array.isArray(types) || !types.length || types.some(t => !services.has(t)) ||
      new Set(types).size !== types.length || (types.includes("Not sure") && types.length > 1)) return;

  const fields = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = data[key] ?? "";
    if (typeof value !== "string" || value.length > limit) return;
    if (value.trim()) fields[key] = value.trim();
    else if (key !== "budget" && key !== "references") return;
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(fields.email)) return;
  return {
    ...fields, project_types: types, product: "axolotl", source: "contact_form",
    collection_consent: true, transfer_consent: true, notice_version: "2026-12-14",
    $geoip_disable: true,
  };
}

async function capture(properties, request) {
  const uuid = randomUUID();
  const timestamp = new Date().toISOString();
  const response = await request(config.host + "/i/v1/analytics/events", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Bearer " + config.key,
      "Content-Type": "application/json",
      "User-Agent": "axolotl-contact/1.0.0",
      "PostHog-Sdk-Info": "axolotl-contact/1.0.0",
      "PostHog-Request-Id": randomUUID(),
      "PostHog-Attempt": "1",
      "PostHog-Request-Timestamp": timestamp,
    },
    body: JSON.stringify({
      created_at: timestamp,
      batch: [{
        event: "contact_submitted", uuid, timestamp, distinct_id: randomUUID(),
        properties, options: { process_person_profile: false },
      }],
    }),
  });
  if (response.status !== 200) return false;
  const result = (await response.json()).results?.[uuid]?.result;
  return result === "ok" || result === "warning";
}

export async function contact(req, res, request = fetch) {
  function reply(status) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify({ sent: status === 200 }));
  }
  if (req.method !== "POST") return reply(405);
  if (req.headers.origin !== "https://axolotl.zip") return reply(403);
  if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json") return reply(415);

  let properties;
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 16384) return reply(413);
      chunks.push(chunk);
    }
    properties = inquiry(JSON.parse(Buffer.concat(chunks).toString("utf8")));
  } catch {
    return reply(400);
  }
  if (!properties) return reply(400);
  try {
    return reply(await capture(properties, request) ? 200 : 502);
  } catch {
    return reply(502);
  }
}
