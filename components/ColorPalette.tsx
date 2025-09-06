import React, { useState } from 'react';
import type { Color } from '../types';
import ClipboardIcon from './icons/ClipboardIcon';

interface ColorPaletteProps {
  colors: Color[];
}

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl ${className}`}>
        {children}
    </div>
);


const ColorPalette: React.FC<ColorPaletteProps> = ({ colors }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4 text-gray-100">Color Palette</h2>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
        {colors.map((color) => (
          <div key={color.hex} className="flex flex-col items-center group">
            <div
              className="w-16 h-16 rounded-full shadow-lg border-2 border-gray-700 cursor-pointer transform group-hover:scale-110 transition-transform"
              style={{ backgroundColor: color.hex }}
              onClick={() => handleCopy(color.hex)}
            />
            <span className="mt-2 text-sm font-medium text-gray-300">{color.name}</span>
            <button
              onClick={() => handleCopy(color.hex)}
              className="mt-1 text-xs text-gray-400 hover:text-purple-400 flex items-center space-x-1"
            >
              <span>{copiedHex === color.hex ? 'Copied!' : color.hex}</span>
              {copiedHex !== color.hex && <ClipboardIcon className="w-3 h-3" />}
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ColorPalette;
