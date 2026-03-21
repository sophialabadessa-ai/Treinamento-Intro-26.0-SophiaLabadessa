import { NextRequest, NextResponse } from 'next/server';
import { ProdutoService } from '../../../services/produtos.service';

export async function GET() {
  try {
    const produtos = await ProdutoService.findAll();
    return NextResponse.json(produtos);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar produtos' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome, descricao, preco } = body;

    if (!nome || !descricao || preco === undefined) {
      return NextResponse.json({ error: 'Nome, descrição e preço são obrigatórios' }, { status: 400 });
    }

    const novoProduto = await ProdutoService.create(nome, descricao, Number(preco));
    return NextResponse.json(novoProduto, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar produto' }, { status: 500 });
  }
}