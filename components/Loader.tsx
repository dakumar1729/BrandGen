import React, { useState, useEffect } from 'react';

const messages = [
  "Igniting creative neurons...",
  "Strategizing brand synergy...",
  "Mixing the perfect color palette...",
  "Sketching iconic logo concepts...",
  "Crafting a memorable slogan...",
  "Designing a viral ad campaign...",
  "Almost there, the magic is happening!",
];

const Loader: React.FC = () => {
  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="text-center py-16 flex flex-col items-center justify-center animate-fade-in">
      <svg className="animate-spin h-12 w-12 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p className="mt-4 text-lg text-gray-300 transition-opacity duration-500">{message}</p>
    </div>
  );
};

export default Loader;
