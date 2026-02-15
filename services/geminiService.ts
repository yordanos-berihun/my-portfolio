
import { GoogleGenAI } from "@google/genai";
import { BIO, EXPERIENCES, SKILLS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askCareerAssistant(userPrompt: string) {
  const context = `
    You are an AI career consultant acting as an assistant for Alex Sterling, a professional software engineer. 
    Here is some background info on Alex:
    - Current Role: ${BIO.title}
    - Summary: ${BIO.about}
    - Key Skills: ${SKILLS.map(s => s.name).join(', ')}
    - Recent Work: ${EXPERIENCES.map(e => `${e.role} at ${e.company}`).join(', ')}

    Your goal is to answer questions about Alex's professional background, why someone should hire them, 
    or give general career advice based on their expertise. Be professional, concise, and enthusiastic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: context,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The career assistant is currently unavailable. Please try again later.";
  }
}
