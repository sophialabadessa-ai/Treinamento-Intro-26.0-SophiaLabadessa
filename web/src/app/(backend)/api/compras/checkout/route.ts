import { NextRequest, NextResponse } from 'next/server';
import { CompraService } from '../../../services/compras.service';

export async function GET() {
  try {
    const compras = await CompraService.findAll();
    return NextResponse.json(compras);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar compras' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, produtoIds } = body;

    // Verificamos se vieram os dados mínimos para a compra
    if (!userId || !produtoIds || !Array.isArray(produtoIds) || produtoIds.length === 0) {
      return NextResponse.json({ error: 'ID do usuário e lista de IDs dos produtos são obrigatórios' }, { status: 400 });
    }

    const novaCompra = await CompraService.create(userId, produtoIds);
    return NextResponse.json(novaCompra, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao processar compra' }, { status: 500 });
  }
}