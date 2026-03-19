import React from 'react';

const CodeInput = ({ code, setCode }) => {
  return (
    <div className="pane glass-panel">
      <div className="pane-header">
        <span>Paste Your Code Here</span>
      </div>
      <textarea
        className="code-textarea"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="// Paste Javascript, Python, React, or any code snippet here..."
        spellCheck="false"
      />
    </div>
  );
};

export default CodeInput;
