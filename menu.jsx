export default function Menu() {
  const links = [
    { nome: 'Início', icone: '' },
    { nome: 'Jogos', icone: '' },
    { nome: 'Programação', icone: '' },
    { nome: 'Contato', icone: '' }
  ];
  return (
    <ul className="side-menu">
      {links.map(link => (
        <li key={link.nome}>
          <span className="icon">{link.icone}</span> {link.nome}
        </li>
      ))}
    </ul>
  );
}