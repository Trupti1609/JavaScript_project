import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const dashboard = async (req, res) => {
  try {
    const stores = await prisma.store.findMany({
      where: { ownerId: req.user.id },
      include: { ratings: true },
    });

    res.json({
      ownerId: req.user.id,
      storeCount: stores.length,
      stores,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch owner dashboard" });
  }
};
