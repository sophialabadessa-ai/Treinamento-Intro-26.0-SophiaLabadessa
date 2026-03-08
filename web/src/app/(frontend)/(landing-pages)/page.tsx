"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProdutoCard } from "@/components/ProdutoCard";

interface Produto {
  nome: string;
  preco: number;
}

export default function Home() {
  const [carrinho, setCarrinho] = useState<Produto[]>([]);

  const valorTotalDoCarrinho = carrinho.reduce((total, produto) => total + produto.preco, 0);

  function adicionarItem(nome: string, preco: number) {
    const novoProduto = { nome, preco };
    setCarrinho([...carrinho, novoProduto]); 
  }

  function removerItem(nome: string) {
    const index = carrinho.findIndex((p) => p.nome === nome);
    if (index !== -1) {
      const novoCarrinho = [...carrinho];
      novoCarrinho.splice(index, 1);
      setCarrinho(novoCarrinho); 
    }
  }

  return (
    <div style={{ backgroundColor: '#F5F5DC', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      <Navbar 
        quantidadeItens={carrinho.length} 
        valorTotal={valorTotalDoCarrinho} 
      />

      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h2 style={{ color: '#A61B26', marginBottom: '40px' }}>Um café para cada momento...</h2>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          
          <ProdutoCard
            nome="Foco Total"
            descricao="Para te dar aquela concentração com notas cítricas."
            preco={42.00}
            icone="🍋"
            aoAdicionar={() => adicionarItem("Foco Total", 42.00)}
            aoRemover={() => removerItem("Foco Total")}
          />

          <ProdutoCard
            nome="Para tudo!"
            descricao="desacelera."
            preco={32.00}
            icone="🧘‍♀️"
            aoAdicionar={() => adicionarItem("Para tudo!", 32.00)}
            aoRemover={() => removerItem("Para tudo!")}
          />

          <ProdutoCard
            nome="Power Expresso"
            descricao="Curto e extremamente forte."
            preco={35.00}
            icone="☕"
            aoAdicionar={() => adicionarItem("Power Expresso", 35.00)}
            aoRemover={() => removerItem("Power Expresso")}
          />

        </div>
      </main>
    </div>
  );
}