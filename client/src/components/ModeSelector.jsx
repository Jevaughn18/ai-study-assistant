import React from 'react';

const ModeSelector = ({ mode, setMode }) => {
  const modes = [
    { key: 'Explain', label: 'Explain' },
    { key: 'Summarize', label: 'Summarize' },
    { key: 'Quiz', label: 'Quiz' },
    { key: 'ELI5', label: 'ELI5' },
  ];

  return (
    <div className="flex flex-wrap justify-center mb-6 space-x-2 space-y-2">
      {modes.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setMode(key)}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            mode === key
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 hover:border-blue-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;