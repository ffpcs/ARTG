
import React, { useState } from 'react';
import { PROFANITY_BLOCKLIST } from '../constants';

interface PlayerSetupScreenProps {
  onPlayerReady: (playerName: string) => void;
  error: string | null;
}

const PlayerSetupScreen: React.FC<PlayerSetupScreenProps> = ({ onPlayerReady, error }) => {
  const [name, setName] = useState('');
  const [validationError, setValidationError] = useState('');

  const validateName = (input: string): boolean => {
    const sanitizedInput = input.trim().toLowerCase();
    if (!sanitizedInput) {
      setValidationError('Please enter a name.');
      return false;
    }
    if (PROFANITY_BLOCKLIST.some(word => sanitizedInput.includes(word))) {
      setValidationError('Please choose a valid name. (e.g., "BETSY R")');
      return false;
    }
    if (!/^[a-zA-Z\s']+ [a-zA-Z]$/.test(input.trim())) {
      setValidationError('Please follow the format "Firstname L".');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    const formattedName = name.trim().toUpperCase();
    if (validateName(formattedName)) {
      onPlayerReady(formattedName);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full animate-fade-in">
      <h3 className="text-3xl font-bold text-yellow-300 mb-2 font-serif">Enter Player Name</h3>
      <p className="text-gray-300 mb-6">Format: First Name & Last Initial (e.g., BETSY R)</p>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., BETSY R"
          className="w-full px-4 py-3 text-center text-lg bg-slate-800 border-2 border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
          maxLength={20}
        />
        {(validationError || error) && <p className="text-red-400 mt-3 text-center">{validationError || error}</p>}
        <button
          type="submit"
          className="w-full mt-6 px-8 py-3 bg-yellow-400 text-slate-900 font-bold text-lg rounded-lg hover:bg-yellow-300 transition-colors duration-200 shadow-md"
        >
          Begin Round
        </button>
      </form>
    </div>
  );
};

export default PlayerSetupScreen;
