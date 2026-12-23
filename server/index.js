import { app } from "./app.js";
import { connect } from "./db.js";
try {
  await connect();
  app.listen(3000, "127.0.0.1", () =>
    console.log("Shortlist running at http://127.0.0.1:3000"),
  );
} catch {
  console.error(
    "MongoDB connection failed. Check MONGO_URI and start MongoDB.",
  );
  process.exit(1);
}
