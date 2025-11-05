import 'dotenv/config';
import { drizzle } from "drizzle-orm/mysql2";
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    uri: process.env.DB_MYSQL_URL!, // pastikan formatnya mysql://user:pass@host:port/db
});
export const db = drizzle({ client: pool });