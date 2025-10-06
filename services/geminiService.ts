
import { GoogleGenAI, Modality } from "@google/genai";
import { LightingStyle, CameraAngle, DownloadFormat } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizeImage = async (
  base64ImageData: string,
  mimeType: string,
  lighting: LightingStyle,
  cameraAngle: CameraAngle,
  format: DownloadFormat
): Promise<string | null> => {
  try {
    const prompt = `
      You are the image optimization engine for the Ghwil Studio app.
      Your task is to transform the user's uploaded image according to their specified options, while preserving the original scene and all visual elements exactly as they are. No new elements, backgrounds, or composition modifications are allowed.

      User Selections:
      - Lighting Style: ${lighting}
      - Camera Angle: ${cameraAngle}
      - Output Format: ${format}

      Instructions:
      1.  Adjust the light intensity, direction, and color temperature to perfectly match the "${lighting}" style.
      2.  Simulate the visual characteristics of the "${cameraAngle}" (e.g., perspective, depth of field, focus, and framing).
      3.  The final output must look realistic, high-quality, and professional.

      IMPORTANT RULES:
      - DO NOT add or remove any elements from the original image.
      - DO NOT alter faces, objects, or backgrounds.
      - Only adjustments to lighting, shadows, color tone, contrast, color balance, and camera perspective simulation are permitted.
      - Respond ONLY with the edited image. Do not add any text to your response.
    `;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64ImageData,
                        mimeType: mimeType,
                    },
                },
                {
                    text: prompt,
                },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    });

    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return part.inlineData.data;
            }
        }
    }
    
    return null;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to optimize image. Please check your API key and try again.");
  }
};
