import React from 'react';
import { type Player } from '../types';
import Leaderboard from './Leaderboard';

interface RoundOverScreenProps {
  player: Player;
  leaderboard: Player[];
  onNextPlayer: () => void;
  onEndGame: () => void;
}

const RoundOverScreen: React.FC<RoundOverScreenProps> = ({ player, leaderboard, onNextPlayer, onEndGame }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
      <h3 className="text-4xl font-bold text-yellow-300 mb-4 font-serif">Round Complete!</h3>
      <p className="text-2xl text-white mb-8">
        Well done, <span className="font-bold">{player.name}</span>! You scored <span className="font-bold">{player.score}</span> points.
      </p>
      
      <div className="w-full max-w-md mb-8">
        <Leaderboard players={leaderboard} currentPlayerName={player.name} />
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={onEndGame}
          className="px-10 py-3 bg-red-700 text-white font-bold text-lg rounded-lg hover:bg-red-600 transition-colors duration-200 shadow-md"
        >
          End Game
        </button>
        <button
          onClick={onNextPlayer}
          className="px-10 py-3 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-500 transition-colors duration-200 shadow-md"
        >
          Next Player
        </button>
      </div>
    </div>
  );
};

export default RoundOverScreen;