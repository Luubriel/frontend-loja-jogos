import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import api from '../services/api';
import { formatPrice } from '../utils/formatPrice';

function AdminList() {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadGames = async () => {
    try {
      setLoading(true);

      const data = await api.getProdutos();
      setGames(data);
      setFilteredGames(data);

      setError(null);
    } catch (err) {
      setError("Erro ao carregar jogos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  // 🔎 Atualiza lista filtrada sempre que search mudar
  useEffect(() => {
    const term = search.toLowerCase();

    const results = games.filter((game) =>
      game.nome.toLowerCase().includes(term)
    );

    setFilteredGames(results);
  }, [search, games]);

  const handleDelete = async (id) => {
    if (!confirm("Tem certeza que deseja excluir?")) return;

    try {
      await api.deleteProduto(id);
      const updated = games.filter((g) => g.id !== id);
      setGames(updated);
      setFilteredGames(updated);
    } catch {
      alert("Erro ao excluir jogo.");
    }
  };

  return (
    <div className="admin-container">
      
      <h1 style={{ color: 'white', marginBottom: '30px' }}>
        Gerenciar Jogos
      </h1>

      <div className="header-actions">
        {/* 🔎 Barra de pesquisa funcional */}
        <input 
          type="text"
          placeholder="Buscar jogos..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="btn-add"
          onClick={() => navigate('/admin/new')}
        >
          <FaPlus style={{ marginRight: 6 }} />
          Novo Jogo
        </button>
      </div>

      {loading && (
        <p style={{ color: 'white' }}>⏳ Carregando jogos...</p>
      )}

      {error && (
        <p style={{
          color: '#ff4d4d',
          background: 'rgba(255,0,0,0.1)',
          padding: '10px'
        }}>
          {error}
        </p>
      )}

      {!loading && !error && filteredGames.length > 0 && (
        <div className="game-list">
          {filteredGames.map((game) => (
            <div key={game.id} className="game-list-item">

              <div className="game-info">
                <img
                  src={game.url_imagem_capa}
                  alt={game.nome}
                  className="game-thumb"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/70/5c2898/ffffff?text=SEM+IMAGEM";
                  }}
                />

                <div className="game-details">
                  <h3>{game.nome}</h3>
                  <p>{formatPrice(game.preco)}</p>
                </div>
              </div>

              <div className="action-buttons">
                <button
                  className="btn-icon"
                  onClick={() => navigate(`/admin/edit/${game.id}`)}
                >
                  <FaEdit />
                </button>
                <button
                  className="btn-icon"
                  onClick={() => handleDelete(game.id)}
                >
                  <FaTrash color="#ff4d4d" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {!loading && !error && filteredGames.length === 0 && (
        <div style={{ color: "#ccc", marginTop: "40px" }}>
          <h3>Nenhum jogo encontrado.</h3>
        </div>
      )}

    </div>
  );
}

export default AdminList;
