import "dotenv";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
    schema: "./src/db/*",
    out: "./drizzle",
    dialect: "mysql",
    dbCredentials: {
        url: process.env.DB_MYSQL_URL!,
    },
});