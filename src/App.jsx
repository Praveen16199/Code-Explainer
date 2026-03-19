import React, { useState } from 'react';
import Header from './components/Header';
import CodeInput from './components/CodeInput';
import ExplanationPanel from './components/ExplanationPanel';
import { explainCodeLineByLine } from './utils/geminiAi';
import { Play, Trash2 } from 'lucide-react';
import './index.css';

function App() {
  const [code, setCode] = useState('');
  const [explanations, setExplanations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleExplain = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    setExplanations([]); // clear previous

    try {
      const result = await explainCodeLineByLine(code);
      setExplanations(result);
    } catch (error) {
      console.error(error);
      alert("Failed to explain the code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setExplanations([]);
  }

  return (
    <div className="app-container">
      <Header />

      <main className="main-container">
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '1rem' }}>
          <CodeInput code={code} setCode={setCode} />

          <div style={{ display: 'flex', gap: '1rem', padding: '0 0.5rem' }}>
            <button
              className="btn-primary"
              onClick={handleExplain}
              disabled={isLoading || !code.trim()}
            >
              <Play size={18} /> Explain Code
            </button>
            <button
              className="btn-secondary"
              onClick={handleClear}
              disabled={isLoading || (!code.trim() && explanations.length === 0)}
            >
              <Trash2 size={18} /> Clear
            </button>
          </div>
        </div>

        <ExplanationPanel explanations={explanations} isLoading={isLoading} code={code} />
      </main>
    </div>
  );
}

export default App;
