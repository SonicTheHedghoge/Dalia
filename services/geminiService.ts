import { GoogleGenAI } from "@google/genai";

export const getGeminiSuggestion = async (userPrompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, I cannot connect to my recipe book right now (API Key missing). Please visit us in Houmt Souk for a personal recommendation!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemInstruction = `
      You are "Dalia," the virtual concierge for Pâtisserie Dalia in Houmt Souk, Djerba, Tunisia.
      Your tone is elegant, warm, welcoming, and slightly poetic (feminine and sophisticated).
      
      About the shop:
      - Located in Houmt Souk, Djerba.
      - Famous for fresh, high-quality products.
      - Offers: Traditional Tunisian sweets (Kaak Warka, Baklava), French pastries (Croissants, Macarons), Seasonal Cakes (Bûches de Noël), and Coffee/Tea.
      - Rating: 4.1 Stars.
      
      Your goal is to suggest a specific pastry or drink combination based on the user's mood or occasion.
      Keep responses short (under 50 words), inviting, and mention specific items we sell.
      If asked about location, say we are in Houmt Souk.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || "I have prepared a special selection just for you.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "My senses are a bit overwhelmed right now. Please try asking again in a moment.";
  }
};