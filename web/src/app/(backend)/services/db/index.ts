import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
};

process.env.DATABASE_URL = "mongodb+srv://rafaelsenger:SOPHIA123@cluster0.pjarv6r.mongodb.net/lojinha?appName=Cluster0";

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;