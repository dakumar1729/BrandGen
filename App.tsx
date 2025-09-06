import React, { useState, useCallback } from 'react';
import type { BrandKit } from './types';
import { generateBrandingAssets } from './services/geminiService';
import BrandInput from './components/BrandInput';
import BrandKitDisplay from './components/BrandKitDisplay';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [brandDescription, setBrandDescription] = useState<string>('');
  const [brandKit, setBrandKit] = useState<BrandKit | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!brandDescription.trim()) {
      setError('Please enter a brand description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setBrandKit(null);

    try {
      const generatedKit = await generateBrandingAssets(brandDescription);
      setBrandKit(generatedKit);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [brandDescription]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center py-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            Infinite Brand Engine AI
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Your personal brand strategist. Describe your vision, and I'll forge a complete brand identity in seconds.
          </p>
        </header>

        <main>
          <BrandInput
            value={brandDescription}
            onChange={(e) => setBrandDescription(e.target.value)}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}

          {isLoading && <Loader />}
          
          {brandKit && !isLoading && (
            <div className="mt-12 animate-fade-in">
              <BrandKitDisplay brandKit={brandKit} />
            </div>
          )}
        </main>
        
        <footer className="text-center py-8 mt-12 text-gray-500 text-sm">
            <p>Powered by Google Gemini. Designed by Infinite Brand Engine AI.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
