import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyAV9qoHPUagtZxmfkD7zmE0BdRGzAD_soM";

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
