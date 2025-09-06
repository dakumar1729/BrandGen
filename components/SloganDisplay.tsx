import React from 'react';

interface SloganDisplayProps {
  slogans: string[];
}

const SloganDisplay: React.FC<SloganDisplayProps> = ({ slogans }) => {
  return (
    <div className="text-center p-8 bg-gray-800 rounded-2xl border border-gray-700 shadow-xl">
      <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">Marketing Slogans</p>
      <div className="space-y-4">
        {slogans.map((slogan, index) => (
            <h2 key={index} className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-400">
                "{slogan}"
            </h2>
        ))}
      </div>
    </div>
  );
};

export default SloganDisplay;
