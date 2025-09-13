// src/components/Header.jsx

import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header-container">
      <div className="logo">
        <Link to="/">Desapeguei</Link>
      </div>
      <nav className="navigation">
        <Link to="/">Home</Link>
        {/* Futuramente, este link pode levar a uma página com todos os classificados e filtros */}
        <Link to="/">Classificados</Link>
        {/* Este é o nosso "gatilho" para o usuário logar/cadastrar */}
        <Link to="/cadastrar-anuncio" className="btn-cadastrar">
          + Cadastrar Classificado
        </Link>
        {/* Futuramente, aqui teremos a lógica para mostrar "Entrar" ou o nome do usuário */}
        <Link to="/login">Entrar</Link>
      </nav>
    </header>
  );
}

export default Header;
