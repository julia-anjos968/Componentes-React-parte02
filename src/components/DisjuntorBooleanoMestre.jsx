import { useState } from 'react';

export default function Disjuntor() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <h2>{ligado ? "Sistema ON" : "Sistema OFF"}</h2>
      <button onClick={() => setLigado(!ligado)}>
        Alternar Energia
      </button>
    </div>
  );
}