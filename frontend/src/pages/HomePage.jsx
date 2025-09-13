// src/pages/HomePage.jsx

import React from "react";
import AnuncioCard from "../components/AnuncioCard"; // <-- A LINHA QUE FALTAVA
import "./HomePage.css";

const mockAnuncios = [
  {
    _id: "1",
    titulo: "Smartphone Usado em Ótimo Estado",
    preco: 890,
    imagens: [],
    usuario: {
      nome: "Maria Silva",
      torre: "Figueira",
      apartamento: "101",
      whatsappNumber: "5511999999901",
    },
  },
  {
    _id: "2",
    titulo: "Bicicleta Caloi Aro 29",
    preco: 1200,
    imagens: [],
    usuario: {
      nome: "João Souza",
      torre: "Pau Brasil",
      apartamento: "204",
      whatsappNumber: "5511999999902",
    },
  },
  {
    _id: "3",
    titulo: "Monitor Gamer 24 polegadas",
    preco: 1500,
    imagens: [],
    usuario: {
      nome: "Ana Costa",
      torre: "Cedro",
      apartamento: "508",
      whatsappNumber: "5511999999903",
    },
  },
  {
    _id: "4",
    titulo: "Cadeira de Escritório Ergonômica",
    preco: 450,
    imagens: [],
    usuario: {
      nome: "Carlos Pereira",
      torre: "Jacarandá",
      apartamento: "302",
      whatsappNumber: "5511999999904",
    },
  },
  {
    _id: "5",
    titulo: 'Livro "O Hobbit" - Edição de Colecionador',
    preco: 75,
    imagens: [],
    usuario: {
      nome: "Juliana Lima",
      torre: "Peroba",
      apartamento: "801",
      whatsappNumber: "5511999999905",
    },
  },
  {
    _id: "6",
    titulo: "Teclado Mecânico sem Fio",
    preco: 300,
    imagens: [],
    usuario: {
      nome: "Ricardo Alves",
      torre: "Jatobá",
      apartamento: "1104",
      whatsappNumber: "5511999999906",
    },
  },
];

function HomePage() {
  return (
    <div className="homepage-container">
      <section className="anuncios-grid">
        {mockAnuncios.map((anuncio) => (
          <AnuncioCard key={anuncio._id} anuncio={anuncio} />
        ))}
      </section>
    </div>
  );
}

export default HomePage;
