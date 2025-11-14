import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

try {
  await prisma.user.deleteMany();

  const usersData = [
    {
      email: 'projectlead@company.com',
      passwordHash: await bcrypt.hash('projectlead1234', 12),
      name: 'Project Lead',
      role: 'PROJECT_LEAD',
    },
  ];

  const users = await Promise.all(
    usersData.map((user) => prisma.user.create({ data: user })),
  );

  console.log('Seed completed successfully!');
} catch (error) {
  console.error('Seed failed:', error);
} finally {
  await prisma.$disconnect();
}
