import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the API using the Vite environment variable
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;
if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

export const explainCodeLineByLine = async (code) => {
  if (!code.trim()) {
    throw new Error("Please provide some code to explain.");
  }

  if (!genAI) {
    throw new Error("Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your .env file and restart the dev server.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
You are an expert code explainer. Analyze the following code snippet and explain it line by line.

CODE:
${code}

Return your response strictly as a JSON array of objects. Each object must have:
- "lineNumber": the integer 1-based line number. Empty lines or whitespace-only lines can be skipped if they have no logical use.
- "codeSnippet": the exact original text of that line (keep formatting).
- "explanation": a clear, concise explanation of what the line does, suitable for a beginner.

OUTPUT FORMAT MUST BE A VALID JSON ARRAY. DO NOT INCLUDE ANY MARKDOWN WRAPPERS OR BACKTICKS. JUST THE JSON ARRAY.
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Clean up potential markdown formatting if the model still returns it
    if (text.startsWith("\`\`\`json")) {
      text = text.replace(/^\`\`\`json\s*/, "").replace(/\s*\`\`\`$/, "");
    }
    else if (text.startsWith("\`\`\`")) {
      text = text.replace(/^\`\`\`\s*/, "").replace(/\s*\`\`\`$/, "");
    }

    const explanations = JSON.parse(text);
    return explanations;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate explanation. Check the console for more details or ensure the API key is valid.");
  }
};
