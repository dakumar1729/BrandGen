import React from 'react';

interface SocialAdDisplayProps {
  imageUrl: string;
}

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl ${className}`}>
        {children}
    </div>
);


const SocialAdDisplay: React.FC<SocialAdDisplayProps> = ({ imageUrl }) => {
  return (
    <Card className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-4 text-gray-100">Social Media Ad</h2>
      <div className="aspect-square w-full bg-gray-700 rounded-lg overflow-hidden flex-grow">
        <img src={imageUrl} alt="Generated Social Media Ad" className="w-full h-full object-cover" />
      </div>
    </Card>
  );
};

export default SocialAdDisplay;
