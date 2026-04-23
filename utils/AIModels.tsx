
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export const chatSession = ai.chats.create({
  model: "gemini-2.5-flash",
});