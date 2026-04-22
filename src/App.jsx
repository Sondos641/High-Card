import React, { useState, useEffect } from "react";
import "./App.css";
import { makeShuffledDeck } from "./utils.jsx";
import PlayingCard from "./PlayingCard.jsx";

function App() {
  // Game state
  const [gameDeck, setGameDeck] = useState([]);
  const [originalDeck, setOriginalDeck] = useState([]);
  const [player1Card, setPlayer1Card] = useState(null);
  const [player2Card, setPlayer2Card] = useState(null);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [roundWinner, setRoundWinner] = useState(null);
  const [gameWinner, setGameWinner] = useState(null);
  const [cardsRemaining, setCardsRemaining] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [roundResultMessage, setRoundResultMessage] = useState("");
  
  // Track total games won (across multiple games)
  const [player1TotalWins, setPlayer1TotalWins] = useState(0);
  const [player2TotalWins, setPlayer2TotalWins] = useState(0);

  // Initialize a new game
  const initializeGame = () => {
    const newShuffledDeck = makeShuffledDeck();
    setGameDeck([...newShuffledDeck]);
    setOriginalDeck([...newShuffledDeck]);
    setPlayer1Card(null);
    setPlayer2Card(null);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setRoundWinner(null);
    setGameWinner(null);
    setIsGameOver(false);
    setRoundResultMessage("");
    setCardsRemaining(newShuffledDeck.length);
  };

  // Start a brand new game (resets total scores as well)
  const startNewGameSession = () => {
    initializeGame();
    setPlayer1TotalWins(0);
    setPlayer2TotalWins(0);
  };

  // Deal cards for a round
  const dealCards = () => {
    if (isGameOver) return;
    
    // Make a copy of the current deck
    const currentDeck = [...gameDeck];
    
    // Check if we have enough cards for another round
    if (currentDeck.length < 2) {
      endGame();
      return;
    }
    
    // Draw two cards
    const card1 = currentDeck.pop();
    const card2 = currentDeck.pop();
    
    setPlayer1Card(card1);
    setPlayer2Card(card2);
    setGameDeck(currentDeck);
    setCardsRemaining(currentDeck.length);
    
    // Determine round winner
    determineRoundWinner(card1, card2);
  };
  
  // Determine who won the current round
  const determineRoundWinner = (card1, card2) => {
    if (card1.rank > card2.rank) {
      // Player 1 wins
      const newScore = player1Score + 1;
      setPlayer1Score(newScore);
      setRoundWinner("player1");
      setRoundResultMessage(`${card1.name}${card1.symbol} beats ${card2.name}${card2.symbol}!`);
      
      // Check if this win ends the game
      if (gameDeck.length - 2 < 2) {
        // Game will end after this round
        setTimeout(() => endGame(newScore, player2Score), 100);
      }
    } else if (card2.rank > card1.rank) {
      // Player 2 wins
      const newScore = player2Score + 1;
      setPlayer2Score(newScore);
      setRoundWinner("player2");
      setRoundResultMessage(`${card2.name}${card2.symbol} beats ${card1.name}${card1.symbol}!`);
      
      if (gameDeck.length - 2 < 2) {
        setTimeout(() => endGame(player1Score, newScore), 100);
      }
    } else {
      // Tie
      setRoundWinner("tie");
      setRoundResultMessage(`Both drew ${card1.name}${card1.symbol}! It's a tie!`);
      
      if (gameDeck.length - 2 < 2) {
        setTimeout(() => endGame(player1Score, player2Score), 100);
      }
    }
  };
  
  // End the current game and declare overall winner
  const endGame = (finalScore1 = player1Score, finalScore2 = player2Score) => {
    setIsGameOver(true);
    
    let winner = null;
    if (finalScore1 > finalScore2) {
      winner = "player1";
      setPlayer1TotalWins(prev => prev + 1);
    } else if (finalScore2 > finalScore1) {
      winner = "player2";
      setPlayer2TotalWins(prev => prev + 1);
    } else {
      winner = "tie";
    }
    
    setGameWinner(winner);
  };
  
  // Reset the current game (keep total wins)
  const resetGame = () => {
    const newShuffledDeck = makeShuffledDeck();
    setGameDeck([...newShuffledDeck]);
    setOriginalDeck([...newShuffledDeck]);
    setPlayer1Card(null);
    setPlayer2Card(null);
    setPlayer1Score(0);
    setPlayer2Score(0);
    setRoundWinner(null);
    setGameWinner(null);
    setIsGameOver(false);
    setRoundResultMessage("");
    setCardsRemaining(newShuffledDeck.length);
  };
  
  // Initialize on mount
  useEffect(() => {
    initializeGame();
  }, []);
  
  // Update remaining cards whenever gameDeck changes
  useEffect(() => {
    if (!isGameOver && gameDeck.length < 2 && gameDeck.length !== 0 && player1Card !== null) {
      endGame();
    }
  }, [gameDeck, isGameOver]);
  
  // Get winner status for card highlighting
  const isPlayer1Winner = roundWinner === "player1";
  const isPlayer2Winner = roundWinner === "player2";
  
  // Get game over message
  const getGameOverMessage = () => {
    if (gameWinner === "player1") {
      return `🏆 Player 1 wins the game ${player1Score} - ${player2Score}! 🏆`;
    } else if (gameWinner === "player2") {
      return `🏆 Player 2 wins the game ${player2Score} - ${player1Score}! 🏆`;
    } else if (gameWinner === "tie") {
      return `🤝 The game ended in a tie ${player1Score} - ${player2Score}! 🤝`;
    }
    return "";
  };
  
  const canDeal = !isGameOver && gameDeck.length >= 2 && !gameWinner;
  
  return (
    <div className="app">
      <div className="game-container">
        <div className="game-header">
          <h1>♠️ HIGH CARD ♥️</h1>
          <div className="deck-info">
            📚 Cards Remaining: {cardsRemaining}
          </div>
        </div>
        
        <div className="players-container">
          {/* Player 1 */}
          <div className="player-section">
            <div className="player-card-area">
              <PlayingCard 
                card={player1Card} 
                playerName="Player 1"
                isWinner={isPlayer1Winner}
              />
            </div>
            <div className="player-score">
              <div className="score-label">SCORE</div>
              <div className="score-value">{player1Score}</div>
            </div>
          </div>
          
          {/* Player 2 */}
          <div className="player-section">
            <div className="player-card-area">
              <PlayingCard 
                card={player2Card} 
                playerName="Player 2"
                isWinner={isPlayer2Winner}
              />
            </div>
            <div className="player-score">
              <div className="score-label">SCORE</div>
              <div className="score-value">{player2Score}</div>
            </div>
          </div>
        </div>
        
        <div className="game-status">
          {roundResultMessage && !isGameOver && (
            <div className={`round-result ${roundWinner === "player1" ? "win" : roundWinner === "player2" ? "loss" : "tie"}`}>
              {roundResultMessage}
            </div>
          )}
          
          {isGameOver && (
            <div className="game-over">
              <h3>🎮 GAME OVER 🎮</h3>
              <p>{getGameOverMessage()}</p>
              <div style={{ marginTop: "12px", fontSize: "0.9rem" }}>
                Total Games: Player 1 ({player1TotalWins}) | Player 2 ({player2TotalWins})
              </div>
            </div>
          )}
          
          {!isGameOver && player1Card && player2Card && (
            <div className="card-values">
              <span>🃏 {player1Card?.name}{player1Card?.symbol} vs {player2Card?.name}{player2Card?.symbol} 🃏</span>
            </div>
          )}
        </div>
        
        <div className="game-actions">
          <button 
            className="btn btn-deal" 
            onClick={dealCards}
            disabled={!canDeal}
          >
            {cardsRemaining >= 2 ? "🎲 DEAL CARDS 🎲" : "NO CARDS LEFT"}
          </button>
          
          <button 
            className="btn btn-restart" 
            onClick={resetGame}
            disabled={!isGameOver && cardsRemaining === 52}
          >
            🔄 NEW GAME
          </button>
          
          <button 
            className="btn btn-new-game" 
            onClick={startNewGameSession}
          >
            ✨ RESET ALL SCORES ✨
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;