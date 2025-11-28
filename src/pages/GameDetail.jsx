// src/pages/GameDetails.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "./GameDetail.css";

export default function GameDetails() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  // Estados novos
  const [plataformaSelecionada, setPlataformaSelecionada] = useState(null);
  const [formatoSelecionado, setFormatoSelecionado] = useState("Digital");
  const [quantidade, setQuantidade] = useState(1);

  useEffect(() => {
    async function fetchGame() {
      try {
        const data = await api.getProduto(id);

        // 🔧 Dados adicionais (até o backend entregar real)
        const dadosExtras = {
          plataformas: ["Playstation 5", "Windows"],
          formatos: ["Digital", "Físico"],
          idioma: "EN",
          genero: "Aventura, Indie, Estratégia",
          idade: "18+",
          legenda: "Pt-Br",
          referencia: "251676",
          desenvolvedor: "Aldkor Studio",
          sobre:
            " Dispatch é uma comédia sobre o ambiente de trabalho de super-heróis onde as suas escolhas importam. Gerencie uma equipe de heróis e planeje quem enviar para as emergências, tudo enquanto equilibra a política do escritório, relacionamentos pessoais e sua própria jornada para se tornar um herói.",
        };

        // Mescla produto real + novos campos
        const produtoCompleto = { ...data, ...dadosExtras };

        setGame(produtoCompleto);

        // Define plataforma padrão
        setPlataformaSelecionada(produtoCompleto.plataformas[0]);
      } catch (error) {
        console.error("Erro ao buscar game:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchGame();
  }, [id]);

  if (loading) return <p>Carregando...</p>;
  if (!game) return <p>Jogo não encontrado.</p>;

  return (
    <div className="game-detail-page">
      <div className="game-detail-container">

        {/* --- COLUNA ESQUERDA --- */}
        <div className="left-panel">
          <div className="main-image-box">
            <img src={game.url_imagem_capa} alt={game.nome} />
          </div>

          <div className="specs">
            <div><strong>Idioma de áudio</strong><p>{game.idioma}</p></div>
            <div><strong>Gênero</strong><p>{game.genero}</p></div>
            <div><strong>Idade</strong><p>{game.idade}</p></div>
            <div><strong>Legenda</strong><p>{game.legenda}</p></div>
          </div>

          <div className="sobre">
            <strong>Sobre</strong>
            <p>{game.sobre}</p>
          </div>
        </div>

        {/* --- COLUNA DIREITA --- */}
        <div className="right-panel">
          <h1>{game.nome}</h1>

          <div className="section-label">SELECIONE A PLATAFORMA</div>
          <div className="platform-buttons">
            {game.plataformas.map((p) => (
              <button
                key={p}
                className={p === plataformaSelecionada ? "active" : ""}
                onClick={() => setPlataformaSelecionada(p)}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="section-label">FORMATO</div>
          <div className="format-buttons">
            {game.formatos.map((f) => (
              <button
                key={f}
                className={f === formatoSelecionado ? "active" : ""}
                onClick={() => setFormatoSelecionado(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="section-label">SELECIONE A QUANTIDADE</div>
          <div className="quantity-box">
            <button onClick={() => quantidade > 1 && setQuantidade(quantidade - 1)}>−</button>
            <span>{String(quantidade).padStart(2, "0")}</span>
            <button onClick={() => setQuantidade(quantidade + 1)}>+</button>
          </div>

          <div className="price-box">
            <div className="buy-icon">

            </div>
            <div className="buy-price">
              R$ {game.preco}
            </div>
          </div>

          <div className="info-box">
            <p><strong>Código de referência</strong><br />{game.referencia}</p>
            <p><strong>Desenvolvedor</strong><br />{game.desenvolvedor}</p>
          </div>

          <div className="section-label">COMPARTILHAR</div>
          <div className="share-icons">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-x-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fas fa-gamepad"></i>
          </div>
          <div class = "vetor-retangulo"></div>
        </div>
      </div>
    </div>
  );
}
