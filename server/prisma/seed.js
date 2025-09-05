import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const pwd = "Admin@123";
  const hash = await bcrypt.hash(pwd, 10);

  await prisma.rating.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: { name: "Admin", email: "admin@example.com", address: "HQ", passwordHash: hash, role: "ADMIN" }
  });

  const owner = await prisma.user.create({
    data: { name: "Store Owner", email: "owner@example.com", address: "Main Street", passwordHash: hash, role: "OWNER" }
  });

  const user = await prisma.user.create({
    data: { name: "Normal User", email: "user@example.com", address: "Town", passwordHash: hash, role: "USER" }
  });

  const store = await prisma.store.create({
    data: { name: "Coffee Shop", email: "shop@example.com", address: "123 Coffee Street", ownerId: owner.id }
  });

  await prisma.rating.create({ data: { value: 5, userId: user.id, storeId: store.id } });

  console.log("✅ Seed complete");
}

main().finally(() => prisma.$disconnect());
