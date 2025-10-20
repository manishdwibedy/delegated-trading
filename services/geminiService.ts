
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this project, we assume the key is available.
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getMarketCommentary = async (netPnl: number, tvl: number): Promise<string> => {
  if (!API_KEY) {
    return "Gemini API key not configured. Market commentary is unavailable.";
  }

  const pnlPercentage = ((netPnl / (tvl - netPnl)) * 100).toFixed(2);
  const outcome = netPnl >= 0 ? 'gain' : 'loss';

  const prompt = `
    You are a financial analyst providing commentary for a trading dashboard.
    A single trade simulation was just run.
    - Total Value Locked (TVL) before trade: $${(tvl - netPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    - Net PnL from the trade: $${netPnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${pnlPercentage}%)

    Write a brief, insightful, and professional market commentary (2-3 sentences) based on this trade's ${outcome}.
    Do not use markdown formatting.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching market commentary from Gemini API:", error);
    return "Could not generate market commentary due to an API error.";
  }
};
