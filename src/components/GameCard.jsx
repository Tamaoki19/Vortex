import './GameCard.css';
import { Play, Heart } from 'lucide-react';

export function GameCard({ title, category, banner, index, isFavorite, onFavorite, onPlay }) {
  return (
    <div className="vortex-card"
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
        <img src={banner} alt={title} className='card-img' />
        <button className={`favorite-btn ${isFavorite ? 'active' : ''}`} onClick={onFavorite}>
              <Heart size={20} fill={isFavorite ? "red" : "transparent"}
              stroke={isFavorite ? "red" : "#94a3b8"} />
              </button>

        <div className="card-content">
            <h4>{title}</h4>
            <p>{category}</p>
            <button className='play-btn' onClick={onPlay}>
              <Play size={20} fill="white" />Jogar
            </button>
        </div>
    </div>
  );
}