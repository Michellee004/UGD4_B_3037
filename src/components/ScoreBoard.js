import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

function ScoreBoard({ moves, matchedCount, totalPairs, onReset, timeElapsed }) {
    const isGameComplete = matchedCount === totalPairs;

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="text-center mb-6">
            <div className="flex justify-center gap-4 mb-4">
                <div className="bg-white/10 backdrop-blur-sm w-32 py-3 rounded-xl border border-white/5 flex flex-col items-center">
                    <p className="text-xs font-semibold text-indigo-300 flex items-center gap-2 mb-1 uppercase tracking-wider">
                        <FaClock /> Waktu
                    </p>
                    <p className="text-2xl font-bold text-white">{formatTime(timeElapsed)}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm w-32 py-3 rounded-xl border border-white/5 flex flex-col items-center">
                    <p className="text-xs font-semibold text-indigo-300 flex items-center gap-2 mb-1 uppercase tracking-wider">
                        <FaMousePointer className="transform -scale-x-100" /> Percobaan
                    </p>
                    <p className="text-2xl font-bold text-white">{moves}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm w-32 py-3 rounded-xl border border-white/5 flex flex-col items-center">
                    <p className="text-xs font-semibold text-indigo-300 flex items-center gap-2 mb-1 uppercase tracking-wider">
                        <FaCheck /> Ditemukan
                    </p>
                    <p className="text-2xl font-bold text-white">{matchedCount}/{totalPairs}</p>
                </div>
            </div>

            {isGameComplete && (
            <div className="mb-4 px-6 py-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-lg animate-fade-in">
              <p className="text-purple-300 font-bold text-lg animate-float-glow">
                🎉 Selamat! Kamu menang dalam {moves} percobaan dengan waktu {formatTime(timeElapsed)}!
              </p>
            </div>
            )}

            <button
                onClick={onReset}
                className="px-6 py-2 bg-purple-400 text-white font-bold rounded-full hover:bg-purple-300 transition-colors duration-200 shadow-lg flex items-center gap-2 mx-auto"
            >
                {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
                {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
            </button>
        </div>
    );
}

export default ScoreBoard;