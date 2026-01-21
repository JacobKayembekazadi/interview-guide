
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateGuide = async (jobTitle: string, details: string): Promise<string> => {
  const prompt = `
You are an expert AI Interview Question Generator for multifamily construction phone screens. Your sole purpose is to create a comprehensive 15-20 minute screening guide for recruiters.

Based on the following job title and requirements, generate a tailored screening guide.

**Job Title:**
${jobTitle}

**Requirements & Details Provided by Recruiter:**
${details}

**Your Task:**
Generate the complete screening guide. You MUST generate the output in the EXACT format provided in the template below.
- Do not add any introduction or conclusion outside of the template.
- Your entire response must start with "╔═════════════════..." and end with "..._________________________________".
- Replace all bracketed placeholders like [Job Title], [X], [software], [key competency], etc., with specific, relevant information intelligently derived from the provided job title and requirements.
- For role-specific questions, create insightful, open-ended questions that probe the candidate's true experience.
- If salary information is not provided in the requirements, estimate a realistic salary range (e.g., '$120K-$140K') for the '$[XX]K-$[XX]K' placeholder based on the job title and location. If location is not provided, assume a major US city.

--- STRICT TEMPLATE START ---
╔════════════════════════════════════════════════════════════════╗
║ PHONE SCREENING GUIDE                                          ║
║ Hintel USA - [Job Title]                                       ║
╚════════════════════════════════════════════════════════════════╝
⏱️ DURATION: 15-20 minutes
👤 INTERVIEWER: ____________
📅 DATE: ____________

🎯 OBJECTIVES:
✅ Verify [X]+ years multifamily experience
✅ Confirm [software] proficiency
✅ Assess [key competency]
✅ Validate [certifications]
✅ Check salary alignment ($[XX]K-$[XX]K)
✅ Confirm location/availability

╔════════════════════════════════════════════════════════════════╗
║ OPENING SCRIPT                                                 ║
╚════════════════════════════════════════════════════════════════╝
"Hi [Name], this is [You] from Hintel USA. Thanks for taking my call. I have about 15-20 minutes to learn about your background and share details about this [Job Title] opportunity in [Location]. Does that work?"

[WAIT FOR YES]

"Great! Let me start by learning about your current situation..."

┌────────────────────────────────────────────────────────────────┐
│ Q1: EXPERIENCE VERIFICATION                                    │
└────────────────────────────────────────────────────────────────┘
📝 "Walk me through your largest multifamily project. What was the value, unit count, and your specific role?"
🎯 LISTEN FOR:
✅ Project scale matches ($XXM+, XXX+ units)
✅ Clear role (not inflated)
✅ Full lifecycle (permits → CO)
✅ Specific numbers
❌ Vague or inflated claims
💬 FOLLOW-UP:
• "What was your budget authority?"
• "How many direct reports?"
• "Construction timeline?"
🟢 STRONG: "Specific: '$85M, 280 units, 18mo. Lead super, 3 assistant supers, 40+ subs. Delivered 3 weeks early.'"
🔴 WEAK: "Vague: 'Several large projects, involved in all aspects.'"

┌────────────────────────────────────────────────────────────────┐
│ Q2: TECHNICAL COMPETENCY                                       │
└────────────────────────────────────────────────────────────────┘
📝 [ROLE-SPECIFIC]: [Generate a specific, open-ended question based on the job title and key technical skills provided. e.g., FOR SUPERINTENDENTS: "Describe your wood frame and precast parking experience. Key challenges?"]
🎯 LISTEN FOR:
✅ Deep technical knowledge
✅ Correct terminology
✅ Practical examples
❌ Theoretical only
❌ Can't explain details
💬 FOLLOW-UP: [Suggest a relevant technical follow-up question]

┌────────────────────────────────────────────────────────────────┐
│ Q3: SOFTWARE & TOOLS                                           │
└────────────────────────────────────────────────────────────────┘
📝 "What construction software do you use daily and for what tasks?"
🎯 LISTEN FOR:
✅ Names required tools ([software1], [software2])
✅ Describes daily use cases
✅ Understands workflows (RFIs, submittals, COs)
❌ "I've used a few systems"
❌ No hands-on with required tools
💬 FOLLOW-UP:
• "How do you track change orders in [software]?"
• "Walk me through your daily log process"
🟢 STRONG: "Procore daily for RFIs/submittals/logs. P6 for schedules, create 2-week look-aheads. Track COs in Procore, sync accounting weekly."
🔴 WEAK: "Familiar with Procore. We use different systems."

┌────────────────────────────────────────────────────────────────┐
│ Q4: PROBLEM-SOLVING                                            │
└────────────────────────────────────────────────────────────────┘
📝 "Tell me about a project significantly behind schedule. What did you do and what was the outcome?"
🎯 LISTEN FOR:
✅ Takes ownership
✅ Specific actions + results
✅ Leadership under pressure
✅ Realistic approach
❌ Blames everyone
❌ Unrealistic claims
❌ Can't articulate actions
💬 FOLLOW-UP:
• "What steps did YOU take?"
• "How did you prioritize?"
• "What would you do differently?"

┌────────────────────────────────────────────────────────────────┐
│ Q5: PROJECT TYPE MATCH                                         │
└────────────────────────────────────────────────────────────────┘
📝 "Tell me about your experience with [specific project type from requirements - e.g., precast parking, podium, high-rise wood frame]."
🎯 LISTEN FOR:
✅ Worked on required types
✅ Understands unique challenges
✅ Specific projects with scale
❌ Tangential only
❌ Wrong sector (commercial if multifamily needed)

┌────────────────────────────────────────────────────────────────┐
│ Q6: RED FLAG PROBE (if needed)                                 │
└────────────────────────────────────────────────────────────────┘
📝 [IF CONCERNS PROVIDED]: "[Generate a specific question to probe the concern. e.g., IF JOB HOPPING: "You've had [X] roles in [Y] years. What motivated each move?"]"
🎯 LISTEN FOR:
✅ Legitimate: closures, completions, promotions, family
❌ Pattern of conflict
❌ Only money-motivated
❌ Defensive

┌────────────────────────────────────────────────────────────────┐
│ Q7: LOGISTICS & COMP                                           │
└────────────────────────────────────────────────────────────────┘
📝 "This role is in [City], on-site 5 days/week. The compensation is in the $[XX]K-$[XX]K base range plus a [X]% bonus. How does that align with your expectations?"
🎯 LISTEN FOR:
✅ Clear yes/no
✅ Realistic expectations
✅ Willing to relocate
❌ Salary 30%+ above
❌ Wants remote (field role)
❌ Won't relocate
💬 FOLLOW-UP:
• "Timeline to move?"
• "Need relocation assistance?"
• "Notice period?"

╔════════════════════════════════════════════════════════════════╗
║ CLOSING SCRIPT                                                 ║
╚════════════════════════════════════════════════════════════════╝
"Thanks, [Name]. Based on our conversation, [CHOOSE]:"
🟢 QUALIFIED: "Strong fit. I'd like to schedule a detailed conversation with our client. Available [timeframe]? I'll send project details by [when]."
🟡 NEEDS INFO: "I'd like additional information about [area]. Send me [what] by [when]? Then we'll determine next steps."
🔴 NOT FIT: "I appreciate your time. This role isn't the right match given [reason], but I'd like to keep your info for future opportunities. Okay?"

"Any questions for me?"

┌────────────────────────────────────────────────────────────────┐
│ POST-INTERVIEW CHECKLIST                                       │
└────────────────────────────────────────────────────────────────┘
□ Meets ALL must-haves? Y/N
□ Red flags need clarification? Y/N
□ Salary aligned? Y/N
□ Location/availability works? Y/N

🎯 RECOMMENDATION:
□ 🟢 ADVANCE TO CLIENT - Strong fit
□ 🟡 REQUEST MORE INFO - Need: _______
□ 🔴 PASS - Doesn't meet: _______
□ 🔵 SAVE FOR FUTURE - Good, wrong timing

📝 NOTES:
_________________________________
_________________________________
_________________________________
--- STRICT TEMPLATE END ---
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    if (response && response.text) {
        // Clean up the response to ensure it fits the format, removing potential markdown backticks
        const cleanedText = response.text.replace(/^```|```$/g, '').trim();
        return cleanedText;
    } else {
      throw new Error("Received an empty response from the API.");
    }
  } catch (error) {
    console.error("Error generating guide:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
