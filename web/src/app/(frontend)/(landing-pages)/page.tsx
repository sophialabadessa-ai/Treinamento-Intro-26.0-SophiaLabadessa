"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { ProdutoCard } from "@/components/ProdutoCard";

const TODOS_OS_CAFES = [
  { nome: "Foco Total", descricao: "Concentração com notas cítricas.", preco: 42.00, icone: "🍋", categoria: "Equilibrado" },
  { nome: "Para tudo!", descricao: "Desacelera e relaxa.", preco: 32.00, icone: "🧘‍♀️", categoria: "Relaxante" },
  { nome: "Power Expresso", descricao: "Curto e extremamente forte.", preco: 35.00, icone: "☕", categoria: "Forte" }
];

interface ItemCarrinho {
  nome: string;
  preco: number;
  quantidade: number;
}

export default function Home() {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [isCarrinhoAberto, setIsCarrinhoAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  
  // 🔑 ESTADO DE LOGIN
  const [usuario, setUsuario] = useState<string | null>(null);
  const [nomeInput, setNomeInput] = useState("");

  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem("carrinho-gnomo");
    if (carrinhoSalvo) setCarrinho(JSON.parse(carrinhoSalvo));

    const usuarioSalvo = localStorage.getItem("usuario-gnomo");
    if (usuarioSalvo) setUsuario(usuarioSalvo);
  }, []);

  useEffect(() => {
    localStorage.setItem("carrinho-gnomo", JSON.stringify(carrinho));
  }, [carrinho]);

  const valorTotalDoCarrinho = carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);

  function handleLogin() {
    if (nomeInput.trim() !== "") {
      setUsuario(nomeInput);
      localStorage.setItem("usuario-gnomo", nomeInput);
    }
  }

  function handleLogout() {
    setUsuario(null);
    localStorage.removeItem("usuario-gnomo");
    setCarrinho([]); // Opcional: limpa o carrinho ao deslogar
  }

  function adicionarItem(nome: string, preco: number) {
    setCarrinho(prev => {
      const existe = prev.find(item => item.nome === nome);
      if (existe) {
        return prev.map(item => item.nome === nome ? { ...item, quantidade: item.quantidade + 1 } : item);
      }
      return [...prev, { nome, preco, quantidade: 1 }];
    });
  }

  function removerItem(nome: string) {
    setCarrinho(prev => {
      const existe = prev.find(item => item.nome === nome);
      if (existe && existe.quantidade > 1) {
        return prev.map(item => item.nome === nome ? { ...item, quantidade: item.quantidade - 1 } : item);
      }
      return prev.filter(item => item.nome !== nome);
    });
  }

  const cafesFiltrados = TODOS_OS_CAFES.filter((cafe) => {
    const bateNome = cafe.nome.toLowerCase().includes(busca.toLowerCase());
    const bateCategoria = categoriaAtiva === "Todos" || cafe.categoria === categoriaAtiva;
    return bateNome && bateCategoria;
  });

  // 🛡️ TELA DE LOGIN (Se não tiver usuário logado)
  if (!usuario) {
    return (
      <div style={{ backgroundColor: '#F5F5DC', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif' }}>
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', textAlign: 'center', width: '350px' }}>
          <h2 style={{ color: '#8B0000' }}>🧙‍♂️ Gnomo Alquimista</h2>
          <p>Bem-vindo! Como você se chama?</p>
          <input 
            type="text" 
            placeholder="Seu nome" 
            value={nomeInput} 
            onChange={(e) => setNomeInput(e.target.value)}
            style={{ padding: '10px', width: '100%', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '20px', outline: 'none' }}
          />
          <button 
            onClick={handleLogin}
            style={{ backgroundColor: '#8B0000', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}
          >
            Entrar na Loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F5F5DC', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* Agora passamos o NOME do usuário e a função de Logout para a Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', backgroundColor: '#8B0000', color: '#F5F5DC' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>🧙‍♂️ Gnomo Alquimista</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span>Olá, <strong>{usuario}</strong>! <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#F5F5DC', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.8rem' }}>Sair</button></span>
          <button onClick={() => setIsCarrinhoAberto(true)} style={{ padding: '10px 15px', backgroundColor: '#F5F5DC', color: '#8B0000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
            🛒 Carrinho ({totalItens})
          </button>
        </div>
      </nav>

      <main style={{ padding: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#8B0000', marginBottom: '20px' }}>Um café para cada momento...</h2>

        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {["Todos", "Forte", "Equilibrado", "Relaxante"].map((cat) => (
            <button key={cat} onClick={() => setCategoriaAtiva(cat)} style={{ padding: '8px 15px', borderRadius: '20px', border: '2px solid #8B0000', backgroundColor: categoriaAtiva === cat ? '#8B0000' : 'transparent', color: categoriaAtiva === cat ? 'white' : '#8B0000', cursor: 'pointer', fontWeight: 'bold' }}>
              {cat}
            </button>
          ))}
        </div>

        <input type="text" placeholder="Buscar café..." value={busca} onChange={(e) => setBusca(e.target.value)} style={{ padding: '12px 20px', width: '100%', maxWidth: '300px', borderRadius: '25px', border: '2px solid #8B0000', marginBottom: '40px', outline: 'none' }} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {cafesFiltrados.map((cafe) => (
            <ProdutoCard key={cafe.nome} nome={cafe.nome} descricao={cafe.descricao} preco={cafe.preco} icone={cafe.icone} aoAdicionar={() => adicionarItem(cafe.nome, cafe.preco)} aoRemover={() => removerItem(cafe.nome)} />
          ))}
        </div>
      </main>

      {isCarrinhoAberto && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', width: '450px', maxWidth: '90%', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #8B0000', paddingBottom: '10px', marginBottom: '20px' }}>
              <h2 style={{ color: '#8B0000', margin: 0 }}>Seu Pedido</h2>
              <button onClick={() => setIsCarrinhoAberto(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#8B0000' }}>✖</button>
            </div>
            {carrinho.length === 0 ? <p style={{ textAlign: 'center', color: '#777' }}>Carrinho vazio.</p> : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {carrinho.map((item, index) => (
                  <li key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{item.nome}</div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>R$ {item.preco.toFixed(2)} cada</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button onClick={() => removerItem(item.nome)} style={{ cursor: 'pointer', border: '1px solid #8B0000', borderRadius: '5px', padding: '2px 8px' }}>-</button>
                      <strong>{item.quantidade}</strong>
                      <button onClick={() => adicionarItem(item.nome, item.preco)} style={{ cursor: 'pointer', border: '1px solid #8B0000', borderRadius: '5px', padding: '2px 8px' }}>+</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div style={{ marginTop: '20px', textAlign: 'right', fontSize: '1.3rem', color: '#8B0000' }}>
              <strong>Total: R$ {valorTotalDoCarrinho.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}