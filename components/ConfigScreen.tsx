import React, { useState } from 'react';
import { Difficulty, type GameConfig } from '../types';

interface ConfigScreenProps {
  onStart: (config: GameConfig) => void;
  onEndGame: () => void;
}

const ConfigScreen: React.FC<ConfigScreenProps> = ({ onStart, onEndGame }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Easy);
  const [numQuestions, setNumQuestions] = useState<5 | 10 | 15>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({ difficulty, numQuestions });
  };

  return (
    <div className="flex flex-col items-center justify-center h-full animate-fade-in">
      <h3 className="text-3xl font-bold text-yellow-300 mb-8 font-serif">Game Setup</h3>
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-8">
        <div>
          <label className="block text-xl font-medium mb-3 text-white">Difficulty Level</label>
          <div className="grid grid-cols-3 gap-3">
            {(Object.values(Difficulty)).map((level) => (
              <button
                type="button"
                key={level}
                onClick={() => setDifficulty(level)}
                className={`p-4 rounded-lg text-center font-bold transition-all duration-200 ${
                  difficulty === level
                    ? 'bg-yellow-400 text-slate-900 shadow-lg scale-105'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xl font-medium mb-3 text-white">Questions per Round</label>
          <div className="grid grid-cols-3 gap-3">
            {/* FIX: Wrapped map function in curly braces for JSX execution. */}
            {([5, 10, 15] as const).map((num) => (
              <button
                type="button"
                key={num}
                onClick={() => setNumQuestions(num)}
                className={`p-4 rounded-lg text-center font-bold transition-all duration-200 ${
                  numQuestions === num
                    ? 'bg-yellow-400 text-slate-900 shadow-lg scale-105'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={onEndGame}
              className="px-6 py-3 bg-red-700 text-white font-bold rounded-lg hover:bg-red-600 transition-colors duration-200 shadow-md"
            >
              End Game
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-green-600 text-white font-bold text-lg rounded-lg hover:bg-green-500 transition-colors duration-200 shadow-md"
            >
              Start Game
            </button>
        </div>
      </form>
    </div>
  );
};

export default ConfigScreen;