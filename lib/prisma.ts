import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL!;
const neonClient = neon(connectionString);

// @ts-ignore
const adapter = new PrismaNeon(neonClient);

export const prisma = new PrismaClient({
  adapter,
  log: ["query"],
});
