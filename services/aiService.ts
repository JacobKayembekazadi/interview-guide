// Unified AI Service with provider auto-detection
import { AIProvider, type AIService, type ScreeningGuide } from "./aiTypes";
import { GeminiProvider } from "./providers/gemini";
import { OpenAIProvider } from "./providers/openai";
import { AnthropicProvider } from "./providers/anthropic";

// Get available API keys from environment
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const PREFERRED_PROVIDER = import.meta.env.VITE_AI_PROVIDER as AIProvider | undefined;

// Validate API key is real (not a placeholder)
function isValidApiKey(key: string | undefined): key is string {
  if (!key) return false;
  const lowerKey = key.toLowerCase();
  // Ignore common placeholder patterns
  if (lowerKey.includes('your_') || lowerKey.includes('placeholder') || lowerKey === 'xxx' || key.length < 10) {
    return false;
  }
  return true;
}

function getProvider(): { provider: AIService; name: AIProvider } {
  // Check forced provider first
  if (PREFERRED_PROVIDER) {
    switch (PREFERRED_PROVIDER) {
      case AIProvider.GEMINI:
        if (isValidApiKey(GEMINI_API_KEY)) return { provider: new GeminiProvider(GEMINI_API_KEY), name: AIProvider.GEMINI };
        break;
      case AIProvider.OPENAI:
        if (isValidApiKey(OPENAI_API_KEY)) return { provider: new OpenAIProvider(OPENAI_API_KEY), name: AIProvider.OPENAI };
        break;
      case AIProvider.ANTHROPIC:
        if (isValidApiKey(ANTHROPIC_API_KEY)) return { provider: new AnthropicProvider(ANTHROPIC_API_KEY), name: AIProvider.ANTHROPIC };
        break;
    }
  }

  // Auto-detect based on available keys
  if (isValidApiKey(OPENAI_API_KEY)) {
    return { provider: new OpenAIProvider(OPENAI_API_KEY), name: AIProvider.OPENAI };
  }
  if (isValidApiKey(GEMINI_API_KEY)) {
    return { provider: new GeminiProvider(GEMINI_API_KEY), name: AIProvider.GEMINI };
  }
  if (isValidApiKey(ANTHROPIC_API_KEY)) {
    return { provider: new AnthropicProvider(ANTHROPIC_API_KEY), name: AIProvider.ANTHROPIC };
  }

  throw new Error("No AI API key configured. Please set VITE_GEMINI_API_KEY, VITE_OPENAI_API_KEY, or VITE_ANTHROPIC_API_KEY in your .env.local file.");
}

const JSON_PROMPT = `
You are an expert AI Interview Question Generator for multifamily construction phone screens. Your sole purpose is to create a comprehensive 15-20 minute screening guide for recruiters.

Based on the following job title and requirements, generate a tailored screening guide.

**Job Title:**
{{JOB_TITLE}}

**Requirements & Details Provided by Recruiter:**
{{DETAILS}}

**Your Task:**
Generate a screening guide as a JSON object with this exact structure. Replace all placeholders with specific, relevant information derived from the job title and requirements:

{
  "title": "PHONE SCREENING GUIDE",
  "jobTitle": "Hintel USA - [Job Title]",
  "duration": "15-20 minutes",
  "objectives": [
    "Verify X+ years multifamily experience",
    "Confirm software proficiency",
    "Assess key competency",
    "Validate certifications",
    "Check salary alignment ($XXK-$XXK)",
    "Confirm location/availability"
  ],
  "openingScript": "Hi [Name], this is [You] from Hintel USA. Thanks for taking my call. I have about 15-20 minutes to learn about your background and share details about this [Job Title] opportunity in [Location]. Does that work?",
  "questions": [
    {
      "id": "Q1",
      "title": "EXPERIENCE VERIFICATION",
      "question": "Walk me through your largest multifamily project. What was the value, unit count, and your specific role?",
      "listenFor": {
        "good": ["Project scale matches ($XXM+, XXX+ units)", "Clear role (not inflated)", "Full lifecycle (permits → CO)", "Specific numbers"],
        "bad": ["Vague or inflated claims"]
      },
      "followUps": ["What was your budget authority?", "How many direct reports?", "Construction timeline?"],
      "strongExample": "Specific: '$85M, 280 units, 18mo. Lead super, 3 assistant supers, 40+ subs. Delivered 3 weeks early.'",
      "weakExample": "Vague: 'Several large projects, involved in all aspects.'"
    },
    {
      "id": "Q2",
      "title": "TECHNICAL COMPETENCY",
      "question": "[Generate role-specific technical question]",
      "listenFor": {
        "good": ["Deep technical knowledge", "Correct terminology", "Practical examples"],
        "bad": ["Theoretical only", "Can't explain details"]
      },
      "followUps": ["[Relevant technical follow-up]"]
    },
    {
      "id": "Q3",
      "title": "SOFTWARE & TOOLS",
      "question": "What construction software do you use daily and for what tasks?",
      "listenFor": {
        "good": ["Names required tools", "Describes daily use cases", "Understands workflows (RFIs, submittals, COs)"],
        "bad": ["'I've used a few systems'", "No hands-on with required tools"]
      },
      "followUps": ["How do you track change orders?", "Walk me through your daily log process"],
      "strongExample": "Procore daily for RFIs/submittals/logs. P6 for schedules, create 2-week look-aheads.",
      "weakExample": "Familiar with Procore. We use different systems."
    },
    {
      "id": "Q4",
      "title": "PROBLEM-SOLVING",
      "question": "Tell me about a project significantly behind schedule. What did you do and what was the outcome?",
      "listenFor": {
        "good": ["Takes ownership", "Specific actions + results", "Leadership under pressure", "Realistic approach"],
        "bad": ["Blames everyone", "Unrealistic claims", "Can't articulate actions"]
      },
      "followUps": ["What steps did YOU take?", "How did you prioritize?", "What would you do differently?"]
    },
    {
      "id": "Q5",
      "title": "PROJECT TYPE MATCH",
      "question": "Tell me about your experience with [specific project type from requirements].",
      "listenFor": {
        "good": ["Worked on required types", "Understands unique challenges", "Specific projects with scale"],
        "bad": ["Tangential only", "Wrong sector"]
      },
      "followUps": []
    },
    {
      "id": "Q6",
      "title": "RED FLAG PROBE",
      "question": "[Generate question based on any concerns provided, e.g., job hopping]",
      "listenFor": {
        "good": ["Legitimate: closures, completions, promotions, family"],
        "bad": ["Pattern of conflict", "Only money-motivated", "Defensive"]
      },
      "followUps": []
    },
    {
      "id": "Q7",
      "title": "LOGISTICS & COMPENSATION",
      "question": "This role is in [City], on-site 5 days/week. The compensation is in the $XXK-$XXK base range plus bonus. How does that align with your expectations?",
      "listenFor": {
        "good": ["Clear yes/no", "Realistic expectations", "Willing to relocate"],
        "bad": ["Salary 30%+ above", "Wants remote (field role)", "Won't relocate"]
      },
      "followUps": ["Timeline to move?", "Need relocation assistance?", "Notice period?"]
    }
  ],
  "closingScript": {
    "qualified": "Strong fit. I'd like to schedule a detailed conversation with our client. Available [timeframe]? I'll send project details by [when].",
    "needsInfo": "I'd like additional information about [area]. Send me [what] by [when]? Then we'll determine next steps.",
    "notFit": "I appreciate your time. This role isn't the right match given [reason], but I'd like to keep your info for future opportunities."
  },
  "checklist": [
    "Meets ALL must-haves?",
    "Red flags need clarification?",
    "Salary aligned?",
    "Location/availability works?"
  ]
}

IMPORTANT: Return ONLY valid JSON, no markdown code blocks, no explanations before or after. The response must start with { and end with }.
`;

export const generateGuide = async (jobTitle: string, details: string): Promise<ScreeningGuide> => {
  const { provider } = getProvider();

  const prompt = JSON_PROMPT
    .replace("{{JOB_TITLE}}", jobTitle)
    .replace("{{DETAILS}}", details);

  const response = await provider.generateContent(prompt);

  try {
    // Clean up response and parse JSON
    let cleanedResponse = response.trim();
    // Remove markdown code blocks if present
    if (cleanedResponse.startsWith("```")) {
      cleanedResponse = cleanedResponse.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const guide = JSON.parse(cleanedResponse) as ScreeningGuide;
    return guide;
  } catch (error) {
    console.error("Failed to parse AI response as JSON:", error);
    console.error("Raw response:", response);
    throw new Error("Failed to parse the generated guide. Please try again.");
  }
};

export const getActiveProvider = (): AIProvider | null => {
  try {
    const { name } = getProvider();
    return name;
  } catch {
    return null;
  }
};
