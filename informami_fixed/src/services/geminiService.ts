import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSummary(title: string, description: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) return description;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Riassumi questa notizia in massimo 2-3 righe in modo giornalistico e accattivante in italiano.
      Titolo: ${title}
      Descrizione: ${description}`,
    });

    return response.text?.trim() || description;
  } catch (error) {
    console.error("Error generating summary:", error);
    return description;
  }
}
