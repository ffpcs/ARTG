import React, { useState, useEffect } from 'react';
import { type Player, type Question } from '../types';

interface GameScreenProps {
  player: Player;
  questions: Question[];
  onRoundComplete: (score: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ player, questions, onRoundComplete }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    // Reset state for the next question
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [questionIndex]);

  const handleAnswerClick = (option: string) => {
    if (isAnswered) return;

    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQuestion.correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      onRoundComplete(score);
    }
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-600 scale-105';
    }
    if (option === selectedAnswer) {
      return 'bg-red-700';
    }
    return 'bg-slate-700 opacity-60';
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div className="text-lg">Player: <span className="font-bold text-yellow-300">{player.name}</span></div>
        <div className="text-lg">Score: <span className="font-bold text-yellow-300">{score}</span></div>
        <div className="text-lg">Question: <span className="font-bold text-yellow-300">{questionIndex + 1} / {questions.length}</span></div>
      </div>

      <div className="bg-slate-800 p-6 rounded-lg shadow-inner flex-grow flex flex-col justify-center">
        <h3 className="text-2xl md:text-3xl text-center font-serif text-white mb-8">{currentQuestion.question}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              disabled={isAnswered}
              className={`p-4 rounded-lg text-white font-semibold transition-all duration-300 text-left ${getButtonClass(option)}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {isAnswered && (
        <div className="mt-6 text-center animate-fade-in-fast">
          <button
            onClick={handleNextQuestion}
            className="px-10 py-3 bg-yellow-400 text-slate-900 font-bold text-lg rounded-lg hover:bg-yellow-300 transition-colors duration-200 shadow-md"
          >
            {questionIndex < questions.length - 1 ? 'Next Question' : 'Finish Round'}
          </button>
        </div>
      )}
    </div>
  );
};

export default GameScreen;