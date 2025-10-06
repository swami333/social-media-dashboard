
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateContentIdeas = async (topic: string, platform: string): Promise<string> => {
    if (!API_KEY) {
        return Promise.reject(new Error("API key is not configured."));
    }
    
    try {
        const prompt = `Act as a creative social media strategist. Generate 3 distinct and engaging post ideas for ${platform} about "${topic}". For each idea, provide a catchy headline and a short post body (max 280 characters). Format the output clearly with numbering.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 1,
                topK: 1,
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error generating content with Gemini API:", error);
        throw new Error("Failed to generate content ideas. Please check the console for details.");
    }
};
