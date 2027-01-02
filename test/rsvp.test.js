const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/rsvp.js");

async function submit(telefon) {
  const response = {
    status(value) { this.code = value; },
    setHeader() {},
    end(body) { this.data = JSON.parse(body); }
  };
  await handler({
    method: "POST",
    body: { nama: "Test Guest", bilangan: "2", telefon }
  }, response);
  return response;
}

test("validate WhatsApp digits before notifying the host", async t => {
  const original = process.env.RSVP_WEBHOOK_URL;
  t.after(() => {
    if (original === undefined) delete process.env.RSVP_WEBHOOK_URL;
    else process.env.RSVP_WEBHOOK_URL = original;
  });
  const send = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  process.env.RSVP_WEBHOOK_URL = "https://example.invalid/notify";

  for (const phone of ["--------", "12-34-56", "0123+45678", "0123\n45678", ["0123456789"]]) {
    const res = await submit(phone);
    assert.equal(res.code, 400);
    assert.equal(res.data.error, "Nombor WhatsApp tidak sah");
  }
  assert.equal(send.mock.callCount(), 0);
  for (const phone of ["+60 12-345 6789", "(03) 1234 5678", "12345678", 12345678]) {
    const res = await submit(phone);
    assert.equal(res.code, 201);
    assert.equal(res.data.saved, true);
    assert.ok(send.mock.calls.at(-1).arguments[1].body.includes(phone));
  }
  assert.equal(send.mock.callCount(), 4);
});

test("a stalled optional notification cannot hold up a saved RSVP", async t => {
  const original = process.env.RSVP_WEBHOOK_URL;
  t.after(() => {
    if (original === undefined) delete process.env.RSVP_WEBHOOK_URL;
    else process.env.RSVP_WEBHOOK_URL = original;
  });
  process.env.RSVP_WEBHOOK_URL = "https://example.invalid/notify";
  const controller = new AbortController();
  const timeout = t.mock.method(AbortSignal, "timeout", () => controller.signal);
  const send = t.mock.method(globalThis, "fetch", async (_, options) => {
    if (options.signal) {
      controller.abort();
      options.signal.throwIfAborted();
    }
  });
  const res = await submit("0123456789");
  assert.equal(send.mock.callCount(), 1);
  assert.equal(timeout.mock.callCount(), 1);
  assert.equal(send.mock.calls[0].arguments[1].signal, controller.signal);
  assert.equal(res.code, 201);
  assert.equal(res.data.saved, true);
});
