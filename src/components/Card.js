import React from 'react';
import { FaQuestion } from 'react-icons/fa';

// Komponen untuk menampilkan satu kartu memori
// props:
// - card: objek yang berisi informasi kartu (id, icon, color, pairId)
// - isFlipped: boolean apakah kartu sedang terbuka
// - isMatched: boolean apakah kartu sudah berhasil dicocokkan
// - onFlip: fungsi yang dipanggil ketika kartu diklik
function Card({ card, isFlipped, isMatched, onFlip }) {

  // Handler ketika kartu diklik
  // Hanya bisa diklik jika kartu belum terbuka dan belum matched
  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  // Menentukan className berdasarkan status kartu
  const cardClass = `w-20 h-20 flex items-center justify-center text-3xl rounded-xl cursor-pointer select-none transition-all duration-300 transform
  ${isOpen
      ? "bg-white shadow-md scale-100"
      : "bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg hover:scale-105 hover:shadow-xl"}
  ${isMatched ? "opacity-70 ring-2 ring-green-400" : ""}`;

  return (
  <div
  onClick={handleClick}
  className="w-20 h-20 perspective cursor-pointer hover:scale-105 transition-transform duration-300"
  >
    <div
      className={`relative w-full h-full duration-500 transform-style preserve-3d ${
        isOpen ? "rotate-y-180" : ""
      }`}
    >
      {/* FRONT (BELAKANG KARTU) */}
      <div className="absolute w-full h-full backface-hidden flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-200 via-purple-200 to-pink-300 shadow-lg">
        <FaQuestion className="text-black text-2xl" />
      </div>

      {/* BACK (ISI KARTU) */}
      <div className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-xl bg-white shadow-md">
        <span className="text-3xl animate-bounce-once">
          <IconComponent style={{ color: card.color }} />
        </span>
      </div>
    </div>
  </div>
);
}

export default Card;