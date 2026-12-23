import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { app } from "./app.js";
import { Job } from "./db.js";
import { samples } from "../samples.js";
let server, url;
before(async () => {
  await mongoose.connect(
    process.env.TEST_MONGO_URI || "mongodb://127.0.0.1:27017",
    { dbName: "shortlist_test_" + Date.now(), serverSelectionTimeoutMS: 5000 },
  );
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  url = "http://127.0.0.1:" + server.address().port + "/api/jobs";
});
after(async () => {
  server?.close();
  if (mongoose.connection.readyState === 1) await Job.deleteMany({});
  await mongoose.disconnect();
});
function request(method, path = "", data) {
  return fetch(url + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
const { company, role, location, stage, type, mode } = samples()[0];
const example = { company, role, location, stage, type, mode };
test("create, read, move, check persistence and delete", async () => {
  const response = await request("POST", "", example);
  assert.equal(response.status, 201);
  const job = await response.json();
  const path = "/" + job._id;
  assert.deepEqual(await (await request("GET")).json(), [job]);
  assert.equal(
    (await request("PATCH", path, { stage: "Applied" })).status,
    200,
  );
  assert.equal((await Job.findById(job._id)).stage, "Applied");
  assert.equal((await request("DELETE", path)).status, 204);
  assert.equal(await Job.countDocuments(), 0);
  assert.equal(
    (await request("PATCH", path, { role: "Developer" })).status,
    404,
  );
});
test("invalid IDs return 400", async () =>
  assert.equal((await request("DELETE", "/bad")).status, 400));
for (const change of [
  { role: " " },
  { stage: "Invalid" },
  { company: 123 },
  { notes: "x".repeat(1501) },
  { unknown: true },
]) {
  test("reject invalid " + Object.keys(change)[0], async () => {
    const response = await request("POST", "", { ...example, ...change });
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error);
    assert.equal(await Job.countDocuments(), 0);
  });
}
