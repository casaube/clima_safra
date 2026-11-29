import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

// Compatibilidade automática com Prisma Postgres na Vercel:
// se DATABASE_URL vier no formato prisma+postgres://, usa POSTGRES_URL direta quando disponível.
const rawDbUrl = process.env.DATABASE_URL;
const resolvedDbUrl =
  rawDbUrl?.startsWith('prisma+postgres://') && process.env.POSTGRES_URL
    ? process.env.POSTGRES_URL
    : rawDbUrl || process.env.POSTGRES_URL;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['error'],
    ...(resolvedDbUrl ? { datasources: { db: { url: resolvedDbUrl } } } : {}),
  });

globalForPrisma.prisma = prisma;
