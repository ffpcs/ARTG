
import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, type Question } from "../types";

// FIX: Removed `as string` to align with guideline best practices.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (difficulty: Difficulty, count: number): string => {
    const difficultyDescription = {
        [Difficulty.Easy]: "middle school level. The questions should be about major, well-known figures, events, and documents.",
        [Difficulty.Challenging]: "high school or early college level. The questions can cover more specific details, lesser-known figures, and the nuances of key events.",
        [Difficulty.Expert]: "adult or history enthusiast level. The questions should be difficult, requiring deep knowledge of specific battle tactics, political factions, economic factors, and obscure historical facts.",
    };

    return `
      Generate ${count} unique multiple-choice trivia questions about the American Revolution.
      The difficulty level should be: ${difficultyDescription[difficulty]}.
      Cover a balanced range of topics including famous figures, significant battles, important documents, causes of the revolution, and daily life/society of the period.
      
      For each question, provide:
      1. A unique 'id' string (e.g., "ar_q_001").
      2. The 'question' text.
      3. An array of 4 'options'.
      4. The 'correctAnswer', which must exactly match one of the options.
    `;
};

const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.STRING },
        question: { type: Type.STRING },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        correctAnswer: { type: Type.STRING },
      },
      required: ["id", "question", "options", "correctAnswer"],
    },
};

export const fetchTriviaQuestions = async (difficulty: Difficulty, count: number): Promise<Question[]> => {
    try {
        const prompt = generatePrompt(difficulty, count);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 1.2, // Higher temp for more variety
            },
        });

        const jsonText = response.text.trim();
        const questions = JSON.parse(jsonText);

        // Basic validation
        if (!Array.isArray(questions)) {
            throw new Error("API did not return an array of questions.");
        }
        
        return questions.map((q: any) => ({
            id: q.id,
            question: q.question,
            options: q.options,
            correctAnswer: q.correctAnswer
        }));

    } catch (error) {
        console.error("Error fetching trivia questions:", error);
        throw new Error("Failed to generate trivia questions from the API.");
    }
};
