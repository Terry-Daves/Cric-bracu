import http from "http";
import app from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";

// App entry point.
const server = http.createServer(app);

connectDb()
  .then(() => {
    server.listen(env.port, () => {
      console.log(`Server listening on ${env.port}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed", err);
    process.exit(1);
  });
