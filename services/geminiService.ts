import { GoogleGenAI } from "@google/genai";

// The API key is sourced directly from the environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a short, inspiring astronaut bio for a given name.
 * @param name - The full name of the astronaut.
 * @returns A promise that resolves to the generated bio string.
 */
export const generateAstronautBio = async (name: string): Promise<string> => {
    
    const prompt = `
        You are the official AI of the Rwanda Space Agency. 
        Your task is to generate a short, inspiring, and slightly futuristic astronaut bio for a new inductee.
        The bio must be 2-3 sentences long.
        It must assign the astronaut a cool, fictional specialization.
        The name of the new astronaut is: "${name}".

        Example bio for 'Elara Vance': "Specializing in xenolinguistics, Elara Vance is celebrated for establishing first contact with the Cygnian civilization. Her work pioneers new frontiers in interstellar diplomacy."
        
        Now, generate a unique bio for "${name}".
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.9,
                topP: 1,
                topK: 32,
                maxOutputTokens: 100,
                // Added thinkingConfig to reserve tokens for the output, preventing an empty response.
                thinkingConfig: { thinkingBudget: 50 },
            }
        });

        const text = response.text;

        if (!text) {
            throw new Error("Received an empty response from the AI.");
        }
        
        // Clean up the text, removing potential markdown or unwanted quotes
        return text.trim().replace(/^"+|"+$/g, '');

    } catch (error) {
        console.error("Error generating astronaut bio:", error);
        throw new Error("Failed to communicate with the Gemini API.");
    }
};
