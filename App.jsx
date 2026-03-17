import { useState } from 'react';
import Menu from './components/Menu';
import Tabs from './components/Tabs';
import Accordion from './components/Accordion';
import './App.css';

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="app-container">
      <nav className="navbar">
        <button className="menu-toggle" onClick={() => setMenuAberto(!menuAberto)}>
          {menuAberto ? '✕' : '☰'}
        </button>
        <h1 className="logo">GeekHub</h1>
      </nav>

      {menuAberto && <Menu />}

      <main className="content">
        <Tabs />
        <hr className="divider" />
        <Accordion />
      </main>
    </div>
  );
}