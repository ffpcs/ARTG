import React from 'react';
import { type Player } from '../types';

interface LeaderboardProps {
  players: Player[];
  currentPlayerName?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ players, currentPlayerName }) => {
  const topPlayers = players.slice(0, 5);

  return (
    <div className="w-full bg-slate-800/80 p-4 sm:p-6 rounded-xl border border-slate-600 shadow-lg">
      <h4 className="text-2xl font-bold text-yellow-300 mb-4 text-center font-serif">Leaderboard</h4>
      <ol className="space-y-3">
        {topPlayers.map((player, index) => (
          <li
            key={`${player.name}-${index}`}
            className={`flex justify-between items-center p-3 rounded-md transition-all duration-300 ${
              player.name === currentPlayerName
                ? 'bg-yellow-400/90 text-slate-900 scale-105 shadow-md'
                : 'bg-slate-700'
            }`}
          >
            <div className="flex items-center">
              <span className="text-lg font-bold w-8">{index + 1}.</span>
              <span className="text-lg font-medium">{player.name}</span>
            </div>
            <span className="text-lg font-bold">{player.score}</span>
          </li>
        ))}
        {topPlayers.length === 0 && (
            <p className="text-center text-gray-400 py-4">No scores yet. Be the first!</p>
        )}
      </ol>
    </div>
  );
};

export default Leaderboard;
