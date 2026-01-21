// Gemini Provider Adapter
import { GoogleGenAI } from "@google/genai";
import type { AIService } from "../aiTypes";

export class GeminiProvider implements AIService {
    private ai: GoogleGenAI;
    private model: string;

    constructor(apiKey: string, model: string = "gemini-2.0-flash") {
        this.ai = new GoogleGenAI({ apiKey });
        this.model = model;
    }

    async generateContent(prompt: string): Promise<string> {
        try {
            const response = await this.ai.models.generateContent({
                model: this.model,
                contents: prompt,
            });

            if (response && response.text) {
                return response.text.replace(/^```json|```$/g, "").trim();
            }
            throw new Error("Empty response from Gemini API");
        } catch (error) {
            console.error("Gemini API error:", error);
            throw new Error("Failed to communicate with Gemini API");
        }
    }
}
