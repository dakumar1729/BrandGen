import React from 'react';

interface BrandInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const BrandInput: React.FC<BrandInputProps> = ({ value, onChange, onSubmit, isLoading }) => {
  return (
    <div className="max-w-3xl mx-auto bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-2xl">
      <label htmlFor="brand-description" className="block text-sm font-medium text-gray-300 mb-2">
        Enter your brand description
      </label>
      <textarea
        id="brand-description"
        rows={4}
        className="w-full bg-gray-900 border border-gray-600 rounded-lg p-4 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-shadow duration-200 placeholder-gray-500"
        placeholder="e.g., An eco-friendly coffee subscription box for urban adventurers."
        value={value}
        onChange={onChange}
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="mt-4 w-full flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate Brand Kit'
        )}
      </button>
    </div>
  );
};

export default BrandInput;
