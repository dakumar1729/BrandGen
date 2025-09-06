import { GoogleGenAI, Type } from "@google/genai";
import type { BrandKit, Color } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface BrandingTextResponse {
  colorPalette: Color[];
  logoConcept: string;
  marketingSlogans: string[];
}

const generateBrandingText = async (description: string): Promise<BrandingTextResponse> => {
  const prompt = `Generate a brand kit for the following brand description: "${description}".`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colorPalette: {
              type: Type.ARRAY,
              description: "A professional color palette of 5 colors.",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "A descriptive name for the color." },
                  hex: { type: Type.STRING, description: "The hexadecimal code for the color, starting with #." }
                },
                required: ["name", "hex"]
              }
            },
            logoConcept: {
              type: Type.STRING,
              description: "A concise, descriptive concept for a logo. This will be used as a prompt for an image generator."
            },
            marketingSlogans: {
              type: Type.ARRAY,
              description: "Three short, catchy, and memorable marketing slogans for the brand.",
              items: {
                type: Type.STRING
              }
            }
          },
          required: ["colorPalette", "logoConcept", "marketingSlogans"]
        },
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error generating branding text:", error);
    throw new Error("Failed to generate brand identity text. The model might be overloaded.");
  }
};

const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1',
        },
    });
    
    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error("Image generation failed, no images returned.");
    }

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/png;base64,${base64ImageBytes}`;
  } catch(error) {
     console.error("Error generating image:", error);
     throw new Error("Failed to generate image.");
  }
};

export const generateBrandingAssets = async (description: string): Promise<BrandKit> => {
  const brandingText = await generateBrandingText(description);
  
  const logoPrompt = `A modern, minimalist, vector-style logo. The logo concept is: '${brandingText.logoConcept}'. The logo must be on a plain, solid, light-colored background. It should look professional, clean, and iconic. Do not include any text.`;
  
  const socialAdPrompt = `Create a vibrant, eye-catching social media advertisement image for a brand described as: '${description}'. The ad should be suitable for an Instagram post. It should visually represent the brand's new slogan: '${brandingText.marketingSlogans[0]}'. The aesthetic should be modern, clean, and professional, drawing inspiration from the logo concept: '${brandingText.logoConcept}'. Use the following color palette extensively: ${brandingText.colorPalette.map(c => `${c.name} (${c.hex})`).join(', ')}. The final image should be a beautiful, high-quality graphic that feels like a professional ad. Do not include any text.`;

  const [logoImageUrl, socialAdImageUrl] = await Promise.all([
    generateImage(logoPrompt),
    generateImage(socialAdPrompt)
  ]);

  return {
    ...brandingText,
    logoImageUrl,
    socialAdImageUrl,
  };
};
