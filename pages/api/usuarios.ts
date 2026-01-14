import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default {
  datasource: {
    url: process.env.DATABASE_URL,
  },
}