export default function CrachaVisitante({ nome, acesso }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      <h2 style={{ fontSize: '2rem' }}>{nome}</h2>
      <p>Nível de Acesso: {acesso}</p>
    </div>
  );
}

