
import { GoogleGenAI, Modality } from "@google/genai";

export const generateTtsAudio = async (prompt: string): Promise<string | null> => {
  if (!process.env.API_KEY) {
      console.error("API key not found.");
      alert("Error: Gemini API key is not configured.");
      return null;
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Puck" },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return base64Audio;
    } else {
      console.error("No audio data in API response.", response);
      return null;
    }
  } catch (error) {
    console.error("Error calling Gemini TTS API:", error);
    return null;
  }
};
