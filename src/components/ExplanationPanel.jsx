import React from 'react';
import { Bot, Lightbulb } from 'lucide-react';

const ExplanationPanel = ({ explanations, isLoading, code }) => {
  return (
    <div className="pane glass-panel">
      <div className="pane-header">
        <span>AI Explanation</span>
        {isLoading && <span style={{ fontSize: '0.8rem', color: '#6366f1' }}>Analyzing code...</span>}
      </div>
      
      <div className="pane-content">
        <div className="explanation-content">
          {!code.trim() && !isLoading && explanations.length === 0 && (
            <div className="empty-state">
              <Lightbulb />
              <h3>Awaiting Input</h3>
              <p>Paste some code and click "Explain Code" to see the magic happen.</p>
            </div>
          )}

          {explanations.map((expl, idx) => (
            <div key={idx} className="line-explanation" style={{ animationDelay: `${idx * 0.15}s` }}>
              <span className="expl-line-num">Line {expl.lineNumber}</span>
              <div className="expl-code">{expl.codeSnippet}</div>
              <div className="expl-text">{expl.explanation}</div>
            </div>
          ))}

          {isLoading && (
            <div className="typing-indicator">
              <Bot size={18} color="#6366f1" />
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplanationPanel;
