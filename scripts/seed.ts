
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('johndoe123', 12)
  const testPassword = await bcrypt.hash('password123', 12)

  const adminUser = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: adminPassword,
      name: 'John Doe',
      role: 'ADMIN',
      onboardingStatus: 'COMPLETED',
      profile: {
        create: {
          firstName: 'John',
          lastName: 'Doe',
          phone: '555-0123',
          street: '123 Main St',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
          hasBusinessEntity: true,
          businessName: 'Doe Enterprises LLC',
          businessType: 'LLC',
          ein: '12-3456789',
          naicsCode: '541511',
          creditGoals: ['BUILD_BUSINESS_CREDIT', 'SECURE_FUNDING'],
          targetFunding: 100000,
          estimatedCreditScore: 750,
          monthlyIncome: 15000
        }
      }
    }
  })

  const testUser = await prisma.user.upsert({
    where: { email: 'test@nxtlvl.com' },
    update: {},
    create: {
      email: 'test@nxtlvl.com',
      password: testPassword,
      name: 'Test User',
      role: 'FREE',
      onboardingStatus: 'NOT_STARTED'
    }
  })

  console.log('Seeding completed!')
  console.log('Admin user:', adminUser)
  console.log('Test user:', testUser)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
