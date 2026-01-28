import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

declare global {
  // evita recriar conexão no hot reload
  var prisma: PrismaClient | undefined
  var pgPool: Pool | undefined
}

// pool do Postgres (1 só)
const pool =
  global.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL
  })

if (process.env.NODE_ENV !== "production") {
  global.pgPool = pool
}

// adapter Prisma 7
const adapter = new PrismaPg(pool)

// PrismaClient usando adapter
const db =
  global.prisma ??
  new PrismaClient({
    adapter
  })

if (process.env.NODE_ENV !== "production") {
  global.prisma = db
}

export default db