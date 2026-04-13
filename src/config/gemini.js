import { GoogleGenAI } from "@google/genai";

const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyCAFiklp2JbxWnHRjT4xLhW5aQgGy6378I";

async function runChat(prompt, retries = 3) {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    console.log(response.text);
    return response.text;

  } catch (error) {
    console.error("Error:", error);

    // 🔁 Retry only for 503 errors
    if (error?.status === 503 && retries > 0) {
      console.log(`Retrying... (${3 - retries + 1})`);

      await new Promise(res => setTimeout(res, 2000)); // wait 2 sec
      return runChat(prompt, retries - 1);
    }

    // ❌ Final fallback
    return "⚠️ Server is busy right now. Please try again later.";
  }
}

export default runChat;
