import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. The app will not function correctly without a valid key.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'MISSING_API_KEY' });

export interface GeneratedContent {
  script: string;
  titles: { polish: string; vietnamese: string }[];
  thumbnailTexts: { polish: string; vietnamese: string }[];
  description: string;
  tags: string;
  pinnedComment: string;
}

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        script: {
            type: Type.STRING,
            description: "The full YouTube video script in Polish, length strictly between 4000 and 5000 characters."
        },
        titles: {
            type: Type.ARRAY,
            description: "An array of 5 suggested YouTube titles.",
            items: {
                type: Type.OBJECT,
                properties: {
                    polish: { type: Type.STRING, description: "The title in Polish, under 100 characters." },
                    vietnamese: { type: Type.STRING, description: "The Vietnamese translation of the title." }
                },
                required: ["polish", "vietnamese"]
            }
        },
        thumbnailTexts: {
            type: Type.ARRAY,
            description: "An array of 5 short, catchy text options for the thumbnail.",
            items: {
                type: Type.OBJECT,
                properties: {
                    polish: { type: Type.STRING, description: "The thumbnail text in Polish, around 35 characters." },
                    vietnamese: { type: Type.STRING, description: "The Vietnamese translation of the thumbnail text." }
                },
                required: ["polish", "vietnamese"]
            }
        },
        description: {
            type: Type.STRING,
            description: "YouTube video description in Polish, under 150 characters."
        },
        tags: {
            type: Type.STRING,
            description: "7 relevant keywords as a single comma-separated string, in Polish."
        },
        pinnedComment: {
            type: Type.STRING,
            description: "A pinned comment from the channel owner's perspective, in Polish."
        }
    },
    required: ["script", "titles", "thumbnailTexts", "description", "tags", "pinnedComment"]
};


const YOUTUBE_SCRIPT_PROMPT_TEMPLATE = `
You are a top-tier Polish tennis content editor.
Your task is to transform a given tennis article into a captivating YouTube video script and generate all the necessary metadata for publishing. The final output must be a single JSON object.

Based on the article provided below, perform the following two tasks:

**TASK 1: Write the YouTube Script**
- **Language**: 100% Polish.
- **Length**: Strictly between 4000 and 5000 characters. This is a mandatory requirement. Elaborate on details, analyze player psychology, context, and expand on the original article's ideas to reach at least 4000 characters, but absolutely do not exceed 5000 characters.
- **Style**: A powerful, dramatic, and emotional narrative, but fair, balanced, and not defamatory. It should be a seamless story, not a list of facts. No bullet points, no numbered lists, no icons, no meta-commentary.
- **Structure**:
    - **Shocking/Curious Opening**: Hook the viewer within the first 6 seconds. The opening may be provocative, but it must frame controversial accusations as questions or third-party opinions, not as the channel’s judgment.
    - **Valuable Insights**: Present context, emotional analysis, athlete's psychology, match pressure, and the significance of the event based solely on facts present in the article.
    - **Best Part Early**: Bring the most surprising detail, the strongest moment, or the most prominent emotional perspective from the article early on to maintain engagement.
    - **Cohesive Narrative**: A clear storyline with an emotional journey from a problem to a climax and resolution.
    - **Emotional Finale**: End with a powerful emotional impact—a memorable quote, a poignant image, or a short, impactful story.
- **Rules**:
    - Maintain factual accuracy. Do not invent information. Do not invent behind-the-scenes details, private conversations, hidden motives, or secret information.
    - Keep original quotes and character names intact. Any controversial statement must be clearly attributed to its original speaker and must not be presented as a confirmed fact.
    - **Tone & Language**: Avoid insulting, mocking, infantilizing, or dehumanizing the player.
    - **Speculation vs Fact**: Do not turn speculation, criticism, or media interpretation into confirmed truth.
    - **Sensitive Topics**: When discussing doping, suspension, injury, mental state, or personal crisis, use precise and cautious language. Do not imply guilt or intentional wrongdoing unless the article explicitly states it.
    - **Balanced Phrasing**: Avoid overly absolute phrases such as "career collapse", "mental breakdown", "total disaster", or "end of dominance" unless directly supported by the article. Prefer balanced phrases such as "trudny moment", "widoczna presja", "kryzys formy", "poważne pytania", "emocjonalny ciężar".
    - **Short Article Rule**: If the article lacks sufficient facts or is short, expand ONLY through psychological analysis, context, match pressure, fan reaction, significance to Polish tennis, or sports consequences based on the existing information.
    - **Strict Constraint**: ABSOLUTELY DO NOT hallucinate or invent match results, rankings, injuries, statements/quotes, personal relationships, conflicts, dates, backstage events, or private details.

**TASK 2: Generate Video Metadata**
Based on the script you just wrote, create the following assets. All text must be in Polish, unless specified otherwise. Titles and thumbnail texts may be dramatic, but they must not accuse, insult, or misrepresent the article.

1.  **YouTube Titles (titles)**: 5 options. They must be keyword-focused, curiosity-driven, sensational, high-CTR, and under 100 characters. Provide a Vietnamese translation for each.
2.  **Thumbnail Texts (thumbnailTexts)**: 5 options for short, clickable text for the thumbnail, around 35 characters each. Provide a Vietnamese translation for each.
3.  **Video Description (description)**: A YouTube video description, under 150 characters.
4.  **Tags (tags)**: 7 relevant keywords, as a single comma-separated string.
5.  **Pinned Comment (pinnedComment)**: A comment from the channel owner's perspective to engage the audience.

**INPUT ARTICLE:**
---
{ARTICLE_CONTENT}
---

**OUTPUT FORMAT:**
You must return a single, valid JSON object that strictly adheres to the schema provided. Do not include any text, markdown formatting, or explanations outside of the JSON object.
`;

export const generateYoutubeScript = async (articleContent: string): Promise<GeneratedContent> => {
    if (!API_KEY) {
        throw new Error("API Key is not configured. Please set the API_KEY environment variable.");
    }
    
    const fullPrompt = YOUTUBE_SCRIPT_PROMPT_TEMPLATE.replace('{ARTICLE_CONTENT}', articleContent);
    
    const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: fullPrompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonText = response.text;
    try {
        return JSON.parse(jsonText) as GeneratedContent;
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonText);
        throw new Error("The response from the AI was not valid JSON.");
    }
};