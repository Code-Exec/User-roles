import { PrismaClient, Role, User } from '@prisma/client';

const prisma = new PrismaClient();

const users: User[] = [
  {
    id: 1,
    name: 'user1',
    email: 'user1@mail.com',
  },
  {
    id: 2,
    name: 'user2',
    email: 'user2@mail.com',
  },
  {
    id: 3,
    name: 'user3',
    email: 'user3@mail.com',
  },
  {
    id: 4,
    name: 'user4',
    email: 'user4@mail.com',
  },
  {
    id: 5,
    name: 'user5',
    email: 'user5@mail.com',
  },
  {
    id: 6,
    name: 'user6',
    email: 'user6@mail.com',
  },
];

const roles: Role[] = [
  {
    id: 1,
    name: 'ADMIN',
  },
  {
    id: 2,
    name: 'ROLE1',
  },
  {
    id: 3,
    name: 'ROLE2',
  },
  {
    id: 4,
    name: 'ROLE3',
  },
  {
    id: 5,
    name: 'GUEST',
  },
];

async function main() {
  await prisma.user.createMany({
    data: users,
  });
  await prisma.role.createMany({
    data: roles,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
