import 'dotenv/config'
import postgres from "postgres"
import { drizzle } from "drizzle-orm/postgres-js"
console.log(process.env.DATABASE_URL)
const sql = postgres(process.env.DATABASE_URL)
export const db = drizzle(sql)