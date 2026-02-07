import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyDBeLoEd8SjzhKU0GqvllF8wGvNXICAGBk";

async function runChat(prompt) {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
  });

  console.log(response.text);
  return response.text;
}

export default runChat;
