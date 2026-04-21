import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllRecetas = async () => {
  try {
    const data = await prisma.receta.findMany();
    console.log("DATOS:", data);
    return data;
  } catch (error) {
    console.error("ERROR REAL:", error);
    throw error;
  }
};

export const getRecetaById = async (id) => {
  return await prisma.receta.findUnique({
    where: { id }
  });
};