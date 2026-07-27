import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI = null;
let model = null;

const initializeAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  GEMINI_API_KEY not set. AI features will be disabled.');
    return;
  }
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
};

initializeAI();

const generateResponse = async (prompt) => {
  if (!model) throw new Error('AI service not configured. Set GEMINI_API_KEY in .env');
  const result = await model.generateContent(prompt);
  return result.response.text();
};

export const generateArticleContent = async (topic) => {
  const prompt = `You are a senior technical writer for a developer community platform.
Given the topic: "${topic}"

Generate a structured article outline in JSON format with these fields:
{
  "title": "A compelling, SEO-friendly article title",
  "introduction": "A 2-3 paragraph engaging introduction (in markdown)",
  "outline": ["Section 1 heading", "Section 2 heading", ...],
  "tags": ["tag1", "tag2", ...] (5-8 relevant lowercase tags),
  "category": "one of: frontend, backend, fullstack, mobile, devops, ai-ml, database, security, career, other"
}

Return ONLY valid JSON, no markdown fences.`;

  const response = await generateResponse(prompt);
  try {
    return JSON.parse(response.replace(/```json?\n?|\n?```/g, '').trim());
  } catch {
    return { title: topic, introduction: response, outline: [], tags: [], category: 'other' };
  }
};

export const explainCode = async (code, language = 'javascript') => {
  const prompt = `You are an expert ${language} developer and educator.
Analyze this ${language} code and provide a structured explanation:

\`\`\`${language}
${code}
\`\`\`

Respond in JSON format:
{
  "explanation": "Clear explanation of what the code does (in markdown)",
  "improvements": ["improvement 1", "improvement 2", ...],
  "bestPractices": ["practice 1", "practice 2", ...],
  "complexity": "Time and space complexity analysis",
  "improvedCode": "Improved version of the code"
}

Return ONLY valid JSON, no markdown fences.`;

  const response = await generateResponse(prompt);
  try {
    return JSON.parse(response.replace(/```json?\n?|\n?```/g, '').trim());
  } catch {
    return { explanation: response, improvements: [], bestPractices: [], complexity: 'N/A', improvedCode: '' };
  }
};

export const improveGrammar = async (text) => {
  const prompt = `You are a professional editor for technical writing.
Improve the grammar, clarity, and readability of this text while keeping the technical accuracy.
Preserve any markdown formatting.

Text:
${text}

Return ONLY the improved text, no explanations.`;
  return generateResponse(prompt);
};

export const generateTags = async (content) => {
  const prompt = `Analyze this article content and generate 5-8 relevant tags for a developer community platform.
Tags should be lowercase, single words or short phrases.

Content:
${content.substring(0, 2000)}

Return ONLY a JSON array of strings. Example: ["react", "hooks", "state-management"]
No markdown fences.`;

  const response = await generateResponse(prompt);
  try {
    return JSON.parse(response.replace(/```json?\n?|\n?```/g, '').trim());
  } catch {
    return [];
  }
};
