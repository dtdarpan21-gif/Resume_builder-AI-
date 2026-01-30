import { prisma } from './prisma'
import { User as AuthUserType } from './auth'

export async function createUser(name: string, email: string, hashedPassword: string) {
  return await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword
    }
  })
}

export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email }
  })
}

export async function findUserById(id: string) {
  return await prisma.user.findUnique({
    where: { id }
  })
}