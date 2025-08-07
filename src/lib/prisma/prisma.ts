import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient()

const globalForPrisma = globalThis as unknown as { prisma?: typeof prisma };

const prismaClient = globalForPrisma.prisma ?? prisma;

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaClient;
}

export default prismaClient;
