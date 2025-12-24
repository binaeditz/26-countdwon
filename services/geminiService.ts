import { GoogleGenAI, Type } from "@google/genai";
import { FortuneResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFortune = async (name: string, resolution: string): Promise<FortuneResponse> => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are a mystical, slightly cyberpunk futuristic fortune teller AI.
    The user's name is "${name}" and their new year's resolution is "${resolution}".
    
    Predict their 2025 with a mix of humor, inspiration, and specific quirky details.
    Be creative. Do not be generic.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fortune: { type: Type.STRING, description: "A creative, slightly unhinged or very inspiring prediction for 2025." },
            luckyNumber: { type: Type.INTEGER, description: "A lucky number for the year." },
            mood: { type: Type.STRING, description: "A one-word mood for the year (e.g., Electric, Chaotic, Zen)." }
          },
          required: ["fortune", "luckyNumber", "mood"]
        }
      }
    });

    const jsonText = response.text || "{}";
    return JSON.parse(jsonText) as FortuneResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      fortune: "The cosmic static interferes with my vision... but 2025 looks bright regardless.",
      luckyNumber: 42,
      mood: "Unknown"
    };
  }
};
