import "dotenv/config";
import mongoose from "mongoose";
import { stages, modes, types } from "../options.js";

export function connect() {
  return mongoose.connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shortlist",
    { serverSelectionTimeoutMS: 5000 },
  );
}
const requiredText = {
  type: String,
  trim: true,
  required: true,
  maxlength: 80,
};
const schema = new mongoose.Schema(
  {
    company: requiredText,
    role: requiredText,
    location: requiredText,
    stage: { type: String, enum: stages, required: true },
    mode: { type: String, enum: modes, required: true },
    type: { type: String, enum: types, required: true },
    notes: { type: String, trim: true, maxlength: 1500, default: "" },
  },
  { timestamps: true, versionKey: false },
);
export const Job = mongoose.model("Job", schema);
