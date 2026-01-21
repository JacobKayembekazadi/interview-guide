// OpenAI Provider Adapter
import type { AIService } from "../aiTypes";

export class OpenAIProvider implements AIService {
    private apiKey: string;
    private model: string;

    constructor(apiKey: string, model: string = "gpt-4o-mini") {
        this.apiKey = apiKey;
        this.model = model;
    }

    async generateContent(prompt: string): Promise<string> {
        try {
            const response = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${this.apiKey}`,
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        {
                            role: "system",
                            content: "You are an expert AI assistant. Always respond with valid JSON when requested.",
                        },
                        {
                            role: "user",
                            content: prompt,
                        },
                    ],
                    temperature: 0.7,
                }),
            });

            if (!response.ok) {
                throw new Error(`OpenAI API error: ${response.status}`);
            }

            const data = await response.json();
            const content = data.choices?.[0]?.message?.content;

            if (!content) {
                throw new Error("Empty response from OpenAI API");
            }

            return content.replace(/^```json|```$/g, "").trim();
        } catch (error) {
            console.error("OpenAI API error:", error);
            throw new Error("Failed to communicate with OpenAI API");
        }
    }
}
