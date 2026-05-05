import "./GameModal.css"; // Removido a barra inicial para garantir o caminho relativo
import { X, Trophy, Users, Clock } from "lucide-react";

export function GameModal({ game, onClose }) {
  if (!game) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <X />
        </button>
        
        <img src={game.banner} alt={game.title} className="modal-banner" />

        <div className="modal-body">
          <span className="modal-category">{game.category}</span>
          <h2>{game.title}</h2>
          <p className="description">
            Prepare-se para uma aventura épica em {game.title}! Embarque em uma
            jornada emocionante, enfrentando desafios, desvendando mistérios e
            conquistando vitórias. Com gráficos impressionantes, jogabilidade
            envolvente e uma história cativante.
          </p>
          
          <div className="game-stats">
            <div className="stat">
              <Trophy size={20} />
              <span>100% Completo</span>
            </div>
            <div className="stat">
              <Users size={20} />
              <span>17K</span>
            </div>
            <div className="stat">
              <Clock size={20} />
              <span>10h 30m</span>
            </div>
          </div>
          <button className="start-game-btn">Jogar</button>
        </div>
      </div>
    </div>
  );
}