import React, { useState } from 'react';
import Chat from './components/Chat';
import ModeSelector from './components/ModeSelector';

function App() {
  const [mode, setMode] = useState('Explain');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-4">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">AI Study Assistant</h1>
      <ModeSelector mode={mode} setMode={setMode} />
      <Chat mode={mode} />
    </div>
  );
}

export default App;