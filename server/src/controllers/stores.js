import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const listStores = async (req, res) => {
  try {
    const stores = await prisma.store.findMany({
      include: { ratings: true, owner: true },
    });
    res.json(stores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch stores" });
  }
};

export const rateStore = async (req, res) => {
  try {
    const { id } = req.params;
    const { value } = req.body;

    const rating = await prisma.rating.upsert({
      where: { userId_storeId: { userId: req.user.id, storeId: parseInt(id) } },
      update: { value },
      create: { value, userId: req.user.id, storeId: parseInt(id) },
    });

    res.json(rating);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to rate store" });
  }
};
