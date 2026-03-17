import { useState } from 'react';

function AccordionItem({ pergunta, resposta }) {
  const [aberto, setAberto] = useState(false);
  return (
    <div className={`accordion-item ${aberto ? 'open' : ''}`}>
      <div className="accordion-header" onClick={() => setAberto(!aberto)}>
        <span>{pergunta}</span>
        <span className="seta">{aberto ? '▲' : '▼'}</span>
      </div>
      <div className="accordion-body">
        <div className="accordion-content">{resposta}</div>
      </div>
    </div>
  );
}

export default function Accordion() {
  return (
    <section className="faq">
      <h2>Perguntas Frequentes</h2>
      <AccordionItem 
        pergunta="O que é React?" 
        resposta="Uma biblioteca JavaScript para criar interfaces de usuário baseadas em componentes." 
      />
      <AccordionItem 
        pergunta="Para que serve o useState?" 
        resposta="É um Hook que permite adicionar o estado do React a componentes de função." 
      />
            <AccordionItem 
        pergunta="Para que serve o useEffect?" 
        resposta="É um Hook que permite executar efeitos colaterais em componentes de função." 
      />
    </section>
  );
}