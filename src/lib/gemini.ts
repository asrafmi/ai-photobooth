import { GoogleGenerativeAI } from "@google/generative-ai";
import { AIStyle } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function transformImageStyle(
  imageBase64: string,
  style: AIStyle
): Promise<string> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-image",
    generationConfig: {
      // @ts-expect-error - responseModalities is supported but not in types yet
      responseModalities: ["TEXT", "IMAGE"],
    },
  });

  // Strip data URL prefix if present
  const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

  const result = await model.generateContent([
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Data,
      },
    },
    style.prompt,
  ]);

  const response = result.response;
  const parts = response.candidates?.[0]?.content?.parts ?? [];

  for (const part of parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image generated from Gemini");
}
