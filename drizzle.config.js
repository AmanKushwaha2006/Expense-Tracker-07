// drizzle.config.js
import { config } from "dotenv";
config({ path: ".env.local" }); // 👈 explicitly load your env file

/** @type { import("drizzle-kit").Config } */
export default {
  schema: "./utils/schema.js",  // adjust if schema path differs
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL, // must NOT be undefined
  },
};
