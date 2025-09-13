// src/components/AnuncioCard.jsx

import React from "react";
import "./AnuncioCard.css";
import placeholderImage from "../assets/placeholder.png";

function AnuncioCard({ anuncio }) {
  const apiBaseUrl =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  const precoFormatado = anuncio.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const imageUrl =
    anuncio.imagens && anuncio.imagens.length > 0
      ? `${apiBaseUrl}/uploads/${anuncio.imagens[0]}`
      : placeholderImage; // Use a imagem importada como fallback

  // --- LÓGICA DO BOTÃO WHATSAPP ---
  // Cria a mensagem padrão que será enviada
  const mensagemWhatsApp = encodeURIComponent(
    `Olá, ${anuncio.usuario.nome}! Vi seu anúncio "${anuncio.titulo}" no Desapeguei e tenho interesse.`
  );
  // Cria o link completo para a API do WhatsApp
  const linkWhatsApp = `https://wa.me/${anuncio.usuario.whatsappNumber}?text=${mensagemWhatsApp}`;

  return (
    <article className="anuncio-card">
      <div className="card-imagem-container">
        <img src={imageUrl} alt={anuncio.titulo} className="card-imagem" />
      </div>
      <div className="card-conteudo">
        <h3 className="card-titulo">{anuncio.titulo}</h3>

        {/* --- NOVAS INFORMAÇÕES DO ANUNCIANTE --- */}
        <div className="card-anunciante-info">
          <p className="card-anunciante">{anuncio.usuario.nome}</p>
          <p className="card-localizacao">
            {anuncio.usuario.torre} - Apto {anuncio.usuario.apartamento}
          </p>
        </div>

        <p className="card-preco">{precoFormatado}</p>

        {/* --- NOVO BOTÃO DE WHATSAPP --- */}
        <a
          href={linkWhatsApp}
          className="card-whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </article>
  );
}

export default AnuncioCard;
