import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const addFavorito = async (usuario_id, receta_id) => {
  return await prisma.favorito.create({
    data: { usuario_id, receta_id }
  });
};

export const getFavoritos = async (usuario_id) => {
  return await prisma.favorito.findMany({
    where: { usuario_id },
    include: { receta: true }
  });
};