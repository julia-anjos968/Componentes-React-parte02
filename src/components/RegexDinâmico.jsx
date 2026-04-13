import { useState } from 'react';

export default function SenhaSecreta() {
  const [senha, setSenha] = useState('');

  return (
    <div>
      <input 
        type="text" 
        value={senha} 
        onChange={(e) => setSenha(e.target.value)} 
        placeholder="Digite a senha mágica"
      />
      
      {senha === "REACT123" ? (
        <p style={{ color: 'lime', fontWeight: 'bold' }}>Acesso Concedido</p>
      ) : (
        <p style={{ color: 'red' }}>Acesso Negado!</p>
      )}
    </div>
  );
}