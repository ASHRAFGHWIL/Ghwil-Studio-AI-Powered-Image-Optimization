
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
  backgroundDescription: string,
  format: DownloadFormat
): Promise<string | null> => {
  try {
    const backgroundInstruction = backgroundDescription.trim()
      ? `
- Background Replacement: Replace the original background with a new, realistic environment described as: "${backgroundDescription.trim()}". The main subject of the image must be perfectly preserved and seamlessly integrated into the new background.
`
      : `
- Background Preservation: The original background must be preserved exactly as it is. No changes should be made to the background.
`;

    const prompt = `
      You are the image optimization engine for the Ghwil Studio app.
      Your task is to transform the user's uploaded image according to their specified options.

      User Selections:
      - Lighting Style: ${lighting}
      - Camera Angle: ${cameraAngle}
      - Output Format: ${format}
      ${backgroundInstruction}
      
      Processing Steps:
      1. Analyze the user's selections.
      2. If a background replacement is requested, replace the background first while preserving the main subject.
      3. Apply the "${lighting}" style to the entire image (subject and background). This includes adjusting light intensity, direction, and color temperature.
      4. Simulate the visual characteristics of the "${cameraAngle}" (e.g., perspective, depth of field, focus, and framing).
      5. Ensure the final output looks realistic, high-quality, and professional.

      IMPORTANT RULES:
      - If a new background is requested, ONLY replace the background. DO NOT add, remove, or alter the main subject(s).
      - If background preservation is requested, DO NOT add or remove any elements from the original image. DO NOT alter faces, objects, or the background. Only adjustments to lighting, shadows, color tone, contrast, and camera perspective simulation are permitted.
      - Respond ONLY with the edited image. Do not include any text, explanations, or markdown in your response.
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
