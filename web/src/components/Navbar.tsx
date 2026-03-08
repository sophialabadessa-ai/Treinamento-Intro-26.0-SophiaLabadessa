interface NavbarProps {
  quantidadeItens: number;
  valorTotal: number;
  aoClicarNoCarrinho: () => void; 
}

export function Navbar(props: NavbarProps) {
  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '15px 30px', backgroundColor: '#8B0000', color: '#F5F5DC', 
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        ☕ Café Expresso
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span>Olá, Sophia L.</span>
        
        {/* 2. Ligamos o onClick no botão! */}
        <button 
          onClick={props.aoClicarNoCarrinho}
          style={{ 
            padding: '10px 15px', backgroundColor: '#F5F5DC', color: '#8B0000', 
            border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          🛒 Carrinho ({props.quantidadeItens}) - R$ {props.valorTotal.toFixed(2)}
        </button>
      </div>
    </nav>
  );
}