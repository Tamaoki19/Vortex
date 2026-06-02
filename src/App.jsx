import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { GameCard } from "./components/GameCard";
import { GameModal } from "./components/GameModal";
import Slider from "./components/Slider";
import { gamesData } from "./data/games";
import { toast, ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("dash");
  const [selectedGame, setSelectedGame] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Filtra os jogos
  const filteredGames = gamesData
    .filter(
      (g) =>
        activeTab === "dash" ||
        (activeTab === "favorites" && favorites.includes(g.id))
    )
    .filter((g) =>
      g.title.toLowerCase().includes(search.toLowerCase())
    );

  // Favoritar jogo
  const toggleFavorite = (id) => {
    const game = gamesData.find((g) => g.id === id);
    const gameTitle = game ? game.title : "Jogo";

    const isFavorite = favorites.includes(id);
    if (isFavorite) {
      toast.info(`game removido dos favoritos: ${gameTitle}`, { theme: "dark" });
    }
    else {
      toast.success(`game adicionado aos favoritos: ${gameTitle}`, { theme: "dark" });
    }

    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    );
  };

  // Inicializa animações
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      mirror: false,
      easing: "ease-in-out",
    });
  }, []);

  // Configuração do slider
  const sliderSettings = {
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
  };

  return (
    <div className="vortex-app">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="vortex-main">
        <Header
          search={search}
          setSearch={setSearch}
        />

        {/* Slider corrigido: Agora enviamos os dados brutos (gamesData) 
          através da prop 'data', permitindo que o Swiper monte os slides internamente.
        */}
        {activeTab === "dash" && (
          <div className="container-slider">
            <Slider settings={sliderSettings} data={gamesData} />
          </div>
        )}

        {/* Conteúdo */}
        <div className="vortex-content">
          <div className="section-title">
            <h2>
              {activeTab === "dash"
                ? "Dashboard"
                : activeTab === "favorites"
                  ? "Favoritos"
                  : "Perfil"}
            </h2>
          </div>

          <div className="vortex-grid">
            {filteredGames.length > 0 ? (
              filteredGames.map((g) => (
                <GameCard
                  key={g.id}
                  title={g.title}
                  category={g.category}
                  banner={g.banner}
                  color={g.color}
                  isFavorite={favorites.includes(g.id)}
                  onFavorite={() => toggleFavorite(g.id)}
                  onPlay={() => setSelectedGame(g)}
                />
              ))
            ) : (
              <p
                style={{
                  color: "#aaa",
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  marginTop: "40px",
                }}
              >
                {activeTab === "favorites"
                  ? "Você ainda não favoritou nenhum jogo."
                  : "Nenhum jogo encontrado."}
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      {selectedGame && (
        <GameModal
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
        />
        

      )}
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Slide}
      />
      
    </div>
    
  );
}

export default App;