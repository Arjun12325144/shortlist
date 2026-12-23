import express from "express";
import mongoose from "mongoose";
import { Job } from "./db.js";

export const app = express();
app.use(express.json({ limit: "20kb" }));
const jobs = express.Router();
app.use("/api/jobs", jobs);
app.use(express.static("dist"));

jobs.get("/", async (req, res) => {
  res.json(await Job.find().sort({ updatedAt: -1, _id: -1 }));
});

jobs.param("id", async (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id))
    return res.status(400).json({ error: "Invalid ID." });
  req.job = await Job.findById(id);
  if (!req.job)
    return res
      .status(404)
      .json({ error: "Application no longer exists. Refresh your board." });
  next();
});

function validate(req, res, next) {
  const fields = [
    "company",
    "role",
    "location",
    "type",
    "mode",
    "stage",
    "notes",
  ];
  const entries = Object.entries(req.body || {});
  if (
    !entries.length ||
    entries.some(
      ([key, value]) => !fields.includes(key) || typeof value !== "string",
    )
  ) {
    return res
      .status(400)
      .json({ error: "Provide valid application fields as text." });
  }
  next();
}
jobs.post("/", validate, async (req, res) => {
  res.status(201).json(await Job.create(req.body));
});
jobs.patch("/:id", validate, async (req, res) => {
  req.job.set(req.body);
  res.json(await req.job.save());
});
jobs.delete("/:id", async (req, res) => {
  await req.job.deleteOne();
  res.sendStatus(204);
});
app.use((err, req, res, next) => {
  if (err.name === "ValidationError")
    return res
      .status(400)
      .json({ error: "Check required fields, lengths and selected options." });
  if (err.status === 400 || err.status === 413)
    return res.status(err.status).json({ error: "Invalid or oversized JSON." });
  console.error(err.name);
  res
    .status(500)
    .json({ error: "Unable to access applications. Please try again." });
});
