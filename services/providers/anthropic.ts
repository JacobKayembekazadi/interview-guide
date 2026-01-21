// Anthropic Provider Adapter
import type { AIService } from "../aiTypes";

export class AnthropicProvider implements AIService {
    private apiKey: string;
    private model: string;

    constructor(apiKey: string, model: string = "claude-3-5-sonnet-20241022") {
        this.apiKey = apiKey;
        this.model = model;
    }

    async generateContent(prompt: string): Promise<string> {
        try {
            const response = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": this.apiKey,
                    "anthropic-version": "2023-06-01",
                    "anthropic-dangerous-direct-browser-access": "true",
                },
                body: JSON.stringify({
                    model: this.model,
                    max_tokens: 4096,
                    messages: [
                        {
                            role: "user",
                            content: prompt,
                        },
                    ],
                }),
            });

            if (!response.ok) {
                throw new Error(`Anthropic API error: ${response.status}`);
            }

            const data = await response.json();
            const content = data.content?.[0]?.text;

            if (!content) {
                throw new Error("Empty response from Anthropic API");
            }

            return content.replace(/^```json|```$/g, "").trim();
        } catch (error) {
            console.error("Anthropic API error:", error);
            throw new Error("Failed to communicate with Anthropic API");
        }
    }
}
