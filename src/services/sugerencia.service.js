import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const crearSugerencia = async (usuario_id, mensaje) => {
  return await prisma.sugerencia.create({
    data: { usuario_id, mensaje }
  });
};