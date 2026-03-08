interface ProdutoProps {
  nome: string;
  descricao: string;
  preco: number;
  icone: string;
  aoAdicionar: () => void; 
  aoRemover: () => void;   
}

export function ProdutoCard(props: ProdutoProps) {
  return (
    <div style={{
      border: '2px solid #8B0000', borderRadius: '10px', padding: '20px',
      backgroundColor: 'white', width: '250px', textAlign: 'center',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ fontSize: '4rem' }}>{props.icone}</div>
      <h3 style={{ color: '#8B0000', margin: '10px 0' }}>{props.nome}</h3>
      <p style={{ fontSize: '0.9rem', color: '#555', minHeight: '40px' }}>{props.descricao}</p>
      
      <p style={{ fontWeight: 'bold', fontSize: '1.3rem', margin: '10px 0' }}>
        R$ {props.preco.toFixed(2)}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
        <button onClick={props.aoRemover} style={{ backgroundColor: '#ffcccc', color: '#8B0000', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          - Remover
        </button>
        <button onClick={props.aoAdicionar} style={{ backgroundColor: '#8B0000', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          + Adicionar
        </button>
      </div>
    </div>
  );
}