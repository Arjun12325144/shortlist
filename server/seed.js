import mongoose from "mongoose";
import { connect, Job } from "./db.js";
import { samples } from "../samples.js";
await connect();
try {
  if (await Job.exists({}))
    console.log("Database already has applications. Skipping examples.");
  else {
    await Job.insertMany(samples(), { timestamps: false });
    console.log("Added 12 examples.");
  }
} finally {
  await mongoose.disconnect();
}
