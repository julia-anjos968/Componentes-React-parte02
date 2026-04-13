export default function AvisoSistema({ mensagem, corAlerta }) {
  return (
    <div style={{ color: corAlerta, padding: '10px', fontWeight: 'bold' }}>
      {mensagem}
    </div>
  );
}