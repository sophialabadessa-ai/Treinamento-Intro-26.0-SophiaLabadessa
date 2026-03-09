interface NavbarProps {
  usuario: string | null;
  quantidadeItens: number;
  valorTotal: number;
  aoClicarNoCarrinho: () => void;
  aoSair: () => void; 
}

export function Navbar(props: NavbarProps) {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '10px 30px', 
      backgroundColor: '#A61B26', 
      color: '#F5F5DC', 
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img 
          src="/imagens/logognomo.png" 
          alt="Logo" 
          style={{ height: '60px', width: 'auto', cursor: 'pointer', objectFit: 'contain' }} 
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <span style={{ fontWeight: '500' }}>
          Olá, <strong>{props.usuario || "Visitante"}</strong>!
          <button 
            onClick={props.aoSair} 
            style={{ background: 'none', border: 'none', color: '#F5F5DC', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.8rem', marginLeft: '10px' }}
          >
            Sair
          </button>
        </span>
        
        <button 
          onClick={props.aoClicarNoCarrinho}
          style={{ 
            padding: '10px 15px', 
            backgroundColor: '#F5F5DC', 
            color: '#8B0000', 
            border: 'none', 
            borderRadius: '8px', 
            fontWeight: 'bold', 
            cursor: 'pointer'
          }}
        >
          🛒 Carrinho ({props.quantidadeItens}) - R$ {props.valorTotal.toFixed(2)}
        </button>
      </div>
    </nav>
  );
}