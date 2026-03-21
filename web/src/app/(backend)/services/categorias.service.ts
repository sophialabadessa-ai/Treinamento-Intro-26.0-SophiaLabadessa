import prisma from './db';

export const CategoriaService = {

  async create(nome: string) {
    return await prisma.categoria.create({
      data: { nome }
    });
  },

  async findAll() {
    return await prisma.categoria.findMany();
  },

  async findById(id: string) {
    return await prisma.categoria.findUnique({
      where: { id }
    });
  },

  async update(id: string, nome: string) {
    return await prisma.categoria.update({
      where: { id },
      data: { nome }
    });
  },

  async delete(id: string) {
    return await prisma.categoria.delete({
      where: { id }
    });
  }
};