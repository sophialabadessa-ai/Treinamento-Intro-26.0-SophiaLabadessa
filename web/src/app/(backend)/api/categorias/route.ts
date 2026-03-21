import { NextRequest, NextResponse } from 'next/server';
import { CategoriaService } from '../../services/categorias.service';

export async function GET() {
  try {
    const categorias = await CategoriaService.findAll(); 
    
    return NextResponse.json(categorias); 
  } catch (error) {
    console.log("🔴 O ERRO REAL É ESSE AQUI:", error);
    return NextResponse.json({ error: "Erro ao buscar categorias" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nome } = body;

    if (!nome) {
      return NextResponse.json({ error: 'O nome é obrigatório' }, { status: 400 });
    }

    const novaCategoria = await CategoriaService.create(nome);
    return NextResponse.json(novaCategoria, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar categoria' }, { status: 500 });
  }
}