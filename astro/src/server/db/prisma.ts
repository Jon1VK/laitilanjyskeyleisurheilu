import { PrismaClient } from "@prisma/client";

// Reuse a single PrismaClient instance across module/HMR reloads in dev and
// across serverless function invocations in prod instead of opening a brand
// new DB connection pool on every request.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (import.meta.env.DEV) {
  globalForPrisma.prisma = prisma;
}
