const recentRsvp = new Map();

function json(response, status, body) {
  response.status(status);
  response.setHeader("Content-Type", "application/json");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(body));
}

module.exports = async function handler(request, response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

  if (request.method === "OPTIONS") {
    return json(response, 204, {});
  }

  if (request.method !== "POST") {
    return json(response, 405, { error: "Method not allowed" });
  }

  const body = request.body || {};
  const nama = String(body.nama || "").trim();
  const telefon = typeof body.telefon === "string" || Number.isSafeInteger(body.telefon)
    ? String(body.telefon).trim() : "";
  const bilangan = String(body.bilangan || "").trim();

  if (nama.length < 2 || nama.length > 100) {
    return json(response, 400, { error: "Nama tidak sah" });
  }
  if (telefon.length > 20 || !/^\+?[0-9 ()-]+$/.test(telefon) ||
      telefon.replace(/\D/g, "").length < 8) {
    return json(response, 400, { error: "Nombor WhatsApp tidak sah" });
  }
  if (!bilangan) {
    return json(response, 400, { error: "Bilangan hadir diperlukan" });
  }

  const record = {
    id: crypto.randomUUID(),
    nama,
    telefon,
    bilangan,
    majlis: String(body.majlis || "").slice(0, 100),
    tarikh: String(body.tarikh || "").slice(0, 100),
    createdAt: new Date().toISOString()
  };

  recentRsvp.set(record.id, record);
  if (recentRsvp.size > 500) {
    recentRsvp.delete(recentRsvp.keys().next().value);
  }

  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        // Leave time to acknowledge the RSVP even if the host service stalls.
        signal: AbortSignal.timeout(3000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `RSVP baharu\nNama: ${record.nama}\nTelefon: ${record.telefon}\nBilangan: ${record.bilangan}\nMajlis: ${record.majlis}`
        })
      });
    } catch {
      // The RSVP remains accepted even if optional notification delivery fails.
    }
  }

  return json(response, 201, { id: record.id, saved: true });
}
