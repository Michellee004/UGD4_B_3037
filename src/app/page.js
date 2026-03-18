'use client';

import React, { useState, useEffect } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';

import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaCarrot, FaPizzaSlice, FaHamburger, FaIceCream, FaSmile, FaMeh, FaSkull } from 'react-icons/fa';

const ALL_ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaCarrot, color: '#ea580c' },
  { icon: FaPizzaSlice, color: '#facc15' },
  { icon: FaHamburger, color: '#c2410c' },
  { icon: FaIceCream, color: '#db2777' },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (pairCount) => {
  const selectedIcons = ALL_ICONS.slice(0, pairCount);
  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);
  return shuffleArray(paired);
};

export default function Home() {

  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const getPairCount = (diff) => {
    switch (diff) {
      case 'medium': return 6;
      case 'hard': return 8;
      case 'easy': default: return 4;
    }
  };

  useEffect(() => {
    resetGame(difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  useEffect(() => {
    let interval;
    if (isPlaying && matchedCards.length < getPairCount(difficulty) * 2) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, matchedCards.length, difficulty]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (!isPlaying) setIsPlaying(true);
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = (currentDiff = difficulty) => {
    setCards(createCards(getPairCount(currentDiff)));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimeElapsed(0);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-purple-950 to-pink-500 p-4">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg flex items-center gap-3">
        <GiCardJoker className="text-pink-300 text-4xl" />
        Memory Card
      </h1>

      {/* DIFFICULTY BUTTON */}
      <div className="flex gap-4 mb-6">

        <button 
          onClick={() => setDifficulty('easy')} 
          className={`px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg 
          ${difficulty === 'easy' 
            ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white scale-105' 
            : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FaSmile /> Easy (4)
        </button>

        <button 
          onClick={() => setDifficulty('medium')} 
          className={`px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg 
          ${difficulty === 'medium' 
            ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white scale-105' 
            : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FaMeh /> Medium (6)
        </button>

        <button 
          onClick={() => setDifficulty('hard')} 
          className={`px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg 
          ${difficulty === 'hard' 
            ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white scale-105' 
            : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <FaSkull /> Hard (8)
        </button>

      </div>

      {/* SCORE */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={getPairCount(difficulty)}
        onReset={() => resetGame(difficulty)}
        timeElapsed={timeElapsed}
      />

      {/* GAME BOARD */}
      <div className="bg-gradient-to-br from-pink-200/10 to-purple-300/10 backdrop-blur-sm p-6 rounded-2xl shadow-2xl">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>

    </div>
  );
}