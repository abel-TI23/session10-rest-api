// prisma/client.js - Singleton Prisma Client
import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  return new PrismaClient()
}

let prisma

if (process.env.NODE_ENV === 'production') {
  prisma = prismaClientSingleton()
} else {
  if (!globalThis.prisma) {
    globalThis.prisma = prismaClientSingleton()
  }
  prisma = globalThis.prisma
}

export default prisma
