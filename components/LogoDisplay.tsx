import React from 'react';

interface LogoDisplayProps {
  concept: string;
  imageUrl: string;
}

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl ${className}`}>
        {children}
    </div>
);

const LogoDisplay: React.FC<LogoDisplayProps> = ({ concept, imageUrl }) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4 text-gray-100">Logo</h2>
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="flex-shrink-0 w-32 h-32 bg-gray-700 rounded-lg flex items-center justify-center overflow-hidden">
          <img src={imageUrl} alt="Generated Logo" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="font-semibold text-purple-300">Concept</h3>
          <p className="text-gray-300 mt-1">{concept}</p>
        </div>
      </div>
    </Card>
  );
};

export default LogoDisplay;
