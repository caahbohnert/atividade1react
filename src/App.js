import React, { useState } from 'react';
import './App.css';

function App() {
  const [mensagem, setMensagem] = useState('Bem-vindo(a) ao React!');

  function alterarMensagem() {
    setMensagem('Você clicou no botão com sucesso 🚀');
  }

  return (
    <div className="container">
      <h1>Olá, Mundo com React 🚀</h1>

      <p>
        Esta é uma aplicação simples desenvolvida para a atividade de
        Engenharia de Software Baseada em Componentes.
      </p>

      <h2>{mensagem}</h2>

      <button onClick={alterarMensagem}>
        Clique Aqui
      </button>
    </div>
  );
}

export default App;