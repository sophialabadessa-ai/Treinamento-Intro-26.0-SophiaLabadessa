import { NextRequest, NextResponse } from 'next/server';
import { CategoriaService } from '../../../services/categorias.service';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const categoria = await CategoriaService.findById(id);
    
    if (!categoria) {
      return NextResponse.json({ error: 'Categoria não encontrada' }, { status: 404 });
    }
    
    return NextResponse.json(categoria);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar categoria' }, { status: 500 });
  }
}

// Único DELETE da rota, com o console.log para debug
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await CategoriaService.delete(id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.log(error); 
    return NextResponse.json({ error: 'Erro ao deletar categoria' }, { status: 500 });
  }
}