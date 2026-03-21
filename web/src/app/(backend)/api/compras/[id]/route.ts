import { NextRequest, NextResponse } from 'next/server';
import { CompraService } from '../../../services/compras.service';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const compra = await CompraService.findById(id);
    
    if (!compra) {
      return NextResponse.json({ error: 'Compra não encontrada' }, { status: 404 });
    }
    
    return NextResponse.json(compra);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar compra' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json({ error: 'ID do usuário é obrigatório para atualização' }, { status: 400 });
    }

    const compraAtualizada = await CompraService.update(id, userId);
    return NextResponse.json(compraAtualizada);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar compra' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await CompraService.delete(id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao deletar compra' }, { status: 500 });
  }
}