import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getSmartSuggestion = async (keyword: string): Promise<string> => {
  if (!API_KEY) {
    return "";
  }
  if (!keyword.trim()) {
    return "";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the following keyword(s), suggest a concise and clear reminder title. The title should be a short, actionable phrase. Only return the title text, nothing else. Keyword(s): "${keyword}"`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 20,
      }
    });

    const suggestion = response.text.trim().replace(/["']/g, '');
    return suggestion;
  } catch {
    return "";
  }
};