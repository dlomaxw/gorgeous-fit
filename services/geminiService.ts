import { GoogleGenAI } from "@google/genai";

export const getFitnessTip = async (goal: string): Promise<string> => {
  // Always fetch the key at the time of the request to capture any user selection
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("API_KEY not found in environment variables.");
    throw new Error("API_KEY_MISSING");
  }

  try {
    // Create a new instance right before making the call
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional fitness coach for Gorgeous Fit, a premier Rwandan sportswear brand. 
      The user's goal is: "${goal}".
      Provide a short, motivating, and actionable fitness tip (under 50 words) that aligns with the brand values of confidence and performance.`,
    });

    return response.text || "Train hard, stay consistent.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};