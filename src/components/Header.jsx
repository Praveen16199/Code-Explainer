import React from 'react';
import { Code2, Sparkles } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="brand">
        <Code2 size={28} />
        <span>Code Explainer <Sparkles size={16} color="#6366f1" style={{marginLeft: '4px', verticalAlign: 'top'}} /></span>
      </div>
      <div>
        {/* Can add extra actions or links here in the future */}
      </div>
    </header>
  );
};

export default Header;
