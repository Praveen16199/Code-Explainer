export const simulateCodeExplanation = async (code) => {
  // Simulate network delay for AI processing
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!code.trim()) {
    throw new Error("Please provide some code to explain.");
  }

  const lines = code.split('\n');
  const explanations = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) continue;

    let text = "This line contains code logic that is executed by the engine.";

    let match;

    // Advanced dynamic parsing heuristic
    if ((match = trimmed.match(/^import\s+(.*?)\s+from\s+['"](.*?)['"]/))) {
      text = `This line imports \`${match[1]}\` from the '${match[2]}' module, making it available for use in this file.`;
    }
    else if ((match = trimmed.match(/^const\s+\[(.*?),\s*(.*?)\]\s*=\s*useState\((.*?)\)/))) {
      text = `This initializes React state. It creates a state variable \`${match[1]}\` defaulting to \`${match[3]}\`, and a setter function \`${match[2]}\` to update it.`;
    }
    else if ((match = trimmed.match(/^(const|let|var)\s+([a-zA-Z0-9_]+)\s*=\s*\((.*?)\)\s*=>/))) {
      const args = match[3] ? `with argument(s) \`${match[3]}\`` : `with no arguments`;
      text = `This creates an arrow function named \`${match[2]}\` ${args}.`;
    }
    else if ((match = trimmed.match(/^(const|let|var)\s+([a-zA-Z0-9_{}\[\]\s]+)\s*=\s*(.*)/))) {
      let varType = match[1] === 'const' ? 'a constant variable' : 'a variable';
      text = `This declares ${varType} named \`${match[2].trim()}\` and initializes it with the value of \`${match[3].replace(/;$/, '')}\`.`;
    }
    else if ((match = trimmed.match(/^(let|var)\s+([a-zA-Z0-9_]+)/))) {
      text = `This declares a variable named \`${match[2]}\` without assigning an initial value.`;
    }
    else if ((match = trimmed.match(/^function\s+([a-zA-Z0-9_]+)\s*\((.*?)\)/))) {
      const args = match[2] ? `taking argument(s): \`${match[2]}\`` : `taking no arguments`;
      text = `This defines a function named \`${match[1]}\` ${args}.`;
    }
    else if ((match = trimmed.match(/^return\s+(.*)/))) {
      let retVal = match[1].replace(/;$/, '');
      if (retVal.startsWith('<') || retVal.startsWith('(')) {
        text = `This returns a JSX or nested element, rendering the UI components to the screen.`;
      } else {
        text = `This exits the function and returns the value: \`${retVal}\` back.`;
      }
    }
    else if ((match = trimmed.match(/^if\s*\((.*?)\)/))) {
      text = `This line begins a conditional block. It checks if \`${match[1]}\` evaluates to true before running the code inside.`;
    }
    else if ((match = trimmed.match(/^else\s+if\s*\((.*?)\)/))) {
      text = `If the previous condition was false, this checks an alternative condition: \`${match[1]}\`.`;
    }
    else if (trimmed.startsWith('else')) {
      text = `This is a fallback block that executes if all previous conditions evaluated to false.`;
    }
    else if ((match = trimmed.match(/^console\.log\((.*?)\)/))) {
      text = `This logs the value of \`${match[1]}\` to the debugging console. Useful for tracking data and troubleshooting.`;
    }
    else if ((match = trimmed.match(/([a-zA-Z0-9_]+)\.map\((.*?)\)/))) {
      text = `This iterates over the \`${match[1]}\` array using the map method to transform its items into a new format.`;
    }
    else if ((match = trimmed.match(/([a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)\((.*?)\)/))) {
      text = `This calls the \`${match[2]}\` method on the \`${match[1]}\` object/variable, passing \`${match[3]}\` as arguments.`;
    }
    else if (trimmed.startsWith('useEffect(')) {
      text = `This initiates a \`useEffect\` hook in React, which handles side-effects like data fetching, subscriptions, or DOM manipulation.`;
    }
    else if (trimmed === '}' || trimmed === '};' || trimmed === '},' || trimmed === ']' || trimmed === '];') {
      text = `This closes the previously opened code block, object, or array.`;
    }
    else if (trimmed.startsWith('<') && trimmed.endsWith('>')) {
      text = `This represents a JSX structural element: \`${trimmed}\`, which dictates the markup.`;
    }
    else if (trimmed.startsWith('//') || trimmed.startsWith('/*')) {
      const commentText = trimmed.replace(/^\/+\*?/, '').replace(/\*+\/$/, '').trim();
      text = `This is a developer comment. It is strictly for human readability and is ignored by the browser. (Comment: "${commentText}")`;
    }
    else if ((match = trimmed.match(/^([a-zA-Z0-9_.]+)\s*([+\-*/]?=)\s*(.*)/))) {
      text = `This updates the value of \`${match[1]}\` to the evaluated result of \`${match[3].replace(/;$/, '')}\`.`;
    }

    explanations.push({
      lineNumber: i + 1,
      codeSnippet: line, // keep original indentation intact
      explanation: text
    });
  }

  return explanations;
};
