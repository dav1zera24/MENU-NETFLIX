import { useState } from 'react';

export default function Tabs() {
  const [abaAtiva, setAbaAtiva] = useState('Games');
  const conteudos = {
    Games: "Minecraft, Elden Ring e Hollow Knight são os favoritos.",
    Tecnologia: "O primeiro computador ocupava 167m².",
    Programação: "JavaScript, Python e C# dominam o mercado em 2026."
  };

  return (
    <section className="tabs-section">
      <div className="tab-buttons">
        {Object.keys(conteudos).map(tab => (
          <button 
            key={tab}
            className={abaAtiva === tab ? 'active' : ''}
            onClick={() => setAbaAtiva(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-panel">
        <p>{conteudos[abaAtiva]}</p>
      </div>
    </section>
  );
}