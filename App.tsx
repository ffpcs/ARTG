import React, { useState, useCallback, useRef } from 'react';
import { GameState, type GameConfig, type Player, type Question } from './types';
import { fetchTriviaQuestions } from './services/geminiService';
import ConfigScreen from './components/ConfigScreen';
import PlayerSetupScreen from './components/PlayerSetupScreen';
import GameScreen from './components/GameScreen';
import RoundOverScreen from './components/RoundOverScreen';
import LoadingSpinner from './components/icons/LoadingSpinner';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.CONFIG);
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<number>(0);
  const [lastFinishedPlayer, setLastFinishedPlayer] = useState<Player | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const progressIntervalRef = useRef<number | null>(null);

  const resetGame = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setGameState(GameState.CONFIG);
    setGameConfig(null);
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setQuestions([]);
    setError(null);
    setLastFinishedPlayer(null);
    setLoadingProgress(0);
  }, []);

  const handleStart = useCallback((config: GameConfig) => {
    setGameConfig(config);
    setGameState(GameState.PLAYER_SETUP);
    setError(null);
  }, []);

  const handlePlayerReady = useCallback(async (playerName: string) => {
    if (!gameConfig) return;

    if (players.some(p => p.name.toUpperCase() === playerName.toUpperCase())) {
      setError("This player name is already taken. Please choose another.");
      return;
    }
    
    const newPlayer: Player = { name: playerName, score: 0 };
    const newPlayers = [...players, newPlayer];
    
    setPlayers(newPlayers);
    setCurrentPlayerIndex(newPlayers.length - 1);
    setGameState(GameState.LOADING_QUESTIONS);
    setError(null);
    setLoadingProgress(0);

    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = window.setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 95) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          return 95;
        }
        return prev + 1;
      });
    }, 150);

    try {
      const fetchedQuestions = await fetchTriviaQuestions(gameConfig.difficulty, gameConfig.numQuestions);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setLoadingProgress(100);

      setTimeout(() => {
        setQuestions(fetchedQuestions);
        setGameState(GameState.PLAYING);
      }, 400);

    } catch (e) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      setError("Failed to load questions. Please try again.");
      setPlayers(prev => prev.filter(p => p.name !== playerName));
      setCurrentPlayerIndex(prev => Math.max(0, prev - 1));
      setGameState(GameState.PLAYER_SETUP);
      setLoadingProgress(0);
    }
  }, [gameConfig, players]);

  const handleRoundComplete = useCallback((score: number) => {
    const player = { ...players[currentPlayerIndex], score };
    setLastFinishedPlayer(player);

    setPlayers(prevPlayers => {
      const updatedPlayers = [...prevPlayers];
      updatedPlayers[currentPlayerIndex] = player;
      return updatedPlayers.sort((a, b) => b.score - a.score);
    });
    setGameState(GameState.ROUND_OVER);
  }, [currentPlayerIndex, players]);

  const handleNextPlayer = useCallback(() => {
    setGameState(GameState.PLAYER_SETUP);
    setError(null);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.CONFIG:
        return <ConfigScreen onStart={handleStart} onEndGame={resetGame} />;
      
      case GameState.PLAYER_SETUP:
        return <PlayerSetupScreen onPlayerReady={handlePlayerReady} error={error} />;
      
      case GameState.LOADING_QUESTIONS:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <LoadingSpinner />
            <p className="mt-4 text-xl text-yellow-300">Generating Questions...</p>
            <div className="mt-4 p-3 bg-yellow-900/50 border border-yellow-700 rounded-lg text-center max-w-md">
              <p className="text-yellow-300">Please wait while we prepare the questions for your round.</p>
            </div>
            <div className="w-full max-w-md mt-6">
              <div className="w-full bg-slate-700 rounded-full h-4 border border-slate-600 shadow-inner">
                <div 
                  className="bg-yellow-400 h-full rounded-full transition-all duration-150 ease-linear" 
                  style={{ width: `${loadingProgress}%` }}
                ></div>
              </div>
              <p className="mt-2 text-lg text-center text-white">{loadingProgress}%</p>
            </div>
          </div>
        );
      
      case GameState.PLAYING:
        if (players.length === 0 || questions.length === 0) {
          setError("Game state is invalid. Resetting.");
          resetGame();
          return null;
        }
        return (
          <GameScreen
            player={players[currentPlayerIndex]}
            questions={questions}
            onRoundComplete={handleRoundComplete}
          />
        );
      
      case GameState.ROUND_OVER:
        if (!lastFinishedPlayer) {
          setError("Game state is invalid. Resetting.");
          resetGame();
          return null;
        }
        return (
          <RoundOverScreen
            player={lastFinishedPlayer}
            leaderboard={players}
            onNextPlayer={handleNextPlayer}
            onEndGame={resetGame}
          />
        );
      
      default:
        return <p>Invalid game state.</p>;
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-white font-sans flex flex-col items-center p-4 sm:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-yellow-300 font-serif tracking-wide">
          American Revolution Trivia
        </h1>
        <p className="text-lg text-slate-300 mt-2">Test your knowledge of history!</p>
      </header>
      <main className="w-full max-w-4xl flex-grow bg-slate-800/50 p-6 sm:p-8 rounded-2xl shadow-2xl border border-slate-700">
        {renderContent()}
      </main>
      <footer className="text-center mt-8 text-slate-500">
        <p>Powered by Gemini</p>
      </footer>
    </div>
  );
};

export default App;