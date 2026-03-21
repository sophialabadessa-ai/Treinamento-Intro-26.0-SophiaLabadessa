import prisma from './db';

export const CompraService = {
  async create(userId: string, produtoIds: string[]) {
    const produtos = await prisma.produto.findMany({
      where: {
        id: { in: produtoIds }
      }
    });

    const precoTotal = produtos.reduce((soma: number, produto: { preco: number }) => soma + produto.preco, 0);

    return await prisma.compra.create({
      data: {
        precoTotal,
        userId,
        produtos: {
          connect: produtoIds.map((id) => ({ id }))
        }
      }
    });
  },

  async findAll() {
    return await prisma.compra.findMany({
      include: { produtos: true }
    });
  },

  async findById(id: string) {
    return await prisma.compra.findUnique({
      where: { id },
      include: { produtos: true }
    });
  },

  async update(id: string, userId: string) {
    return await prisma.compra.update({
      where: { id },
      data: { userId }
    });
  },

  async delete(id: string) {
    return await prisma.compra.delete({
      where: { id }
    });
  }
};