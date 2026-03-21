import prisma from './db';

export const ProdutoService = {
  // 1. Criar
  async create(nome: string, descricao: string, preco: number) {
    return await prisma.produto.create({
      data: { 
        nome, 
        descricao, 
        preco 
      }
    });
  },

  // 2. Listar todos
  async findAll() {
    return await prisma.produto.findMany();
  },

  // 3. Buscar por id
  async findById(id: string) {
    return await prisma.produto.findUnique({
      where: { id }
    });
  },

  // 4. Atualizar
  async update(id: string, nome?: string, descricao?: string, preco?: number) {
    return await prisma.produto.update({
      where: { id },
      data: { nome, descricao, preco }
    });
  },

  // 5. Deletar
  async delete(id: string) {
    return await prisma.produto.delete({
      where: { id }
    });
  }
};