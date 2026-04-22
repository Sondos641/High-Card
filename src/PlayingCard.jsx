import React from 'react';
import './PlayingCard.css';

const PlayingCard = ({ card, playerName, isWinner }) => {
  if (!card) {
    return (
      <div className="card-placeholder">
        <div className="card-back">
          <div className="card-back-pattern">🎴</div>
        </div>
        {playerName && <div className="player-label">{playerName}</div>}
      </div>
    );
  }

  return (
    <div className={`playing-card ${card.color} ${isWinner ? 'winner-card' : ''}`}>
      {playerName && <div className="player-label">{playerName}</div>}
      <div className="card-corner top-left">
        <div className="card-rank">{card.name}</div>
        <div className="card-suit">{card.symbol}</div>
      </div>
      <div className="card-center">
        <div className="center-suit">{card.symbol}</div>
      </div>
      <div className="card-corner bottom-right">
        <div className="card-rank">{card.name}</div>
        <div className="card-suit">{card.symbol}</div>
      </div>
    </div>
  );
};

export default PlayingCard;