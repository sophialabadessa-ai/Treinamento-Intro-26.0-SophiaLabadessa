interface ProdutoProps {
  nome: string;
  descricao: string;
  preco: number;
  imagem: string; 
  aoAdicionar: () => void; 
  aoRemover: () => void;   
}

export function ProdutoCard(props: ProdutoProps) {
  return (
    <div style={{
      border: '1px solid #ddd', borderRadius: '15px', overflow: 'hidden',
      backgroundColor: 'white', width: '280px', textAlign: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
    }}>
      <img 
        src={props.imagem} 
        alt={props.nome} 
        style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
      />
      
      <div style={{ padding: '20px' }}>
        <h3 style={{ color: '#8B0000', margin: '0 0 10px 0', fontSize: '1.4rem' }}>{props.nome}</h3>
        <p style={{ fontSize: '0.9rem', color: '#666', minHeight: '40px' }}>{props.descricao}</p>
        
        <p style={{ fontWeight: 'bold', fontSize: '1.5rem', margin: '15px 0', color: '#333' }}>
          R$ {props.preco.toFixed(2)}
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={props.aoRemover} style={{ flex: 1, backgroundColor: '#eee', color: '#333', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
            -
          </button>
          <button onClick={props.aoAdicionar} style={{ flex: 2, backgroundColor: '#8B0000', color: 'white', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}