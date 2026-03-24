import { transformImageStyle } from "@/lib/gemini";
import { AI_STYLES } from "@/lib/styles";

export async function POST(req: Request) {
  try {
    const { imageBase64, styleId } = await req.json();

    if (!imageBase64 || !styleId) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const style = AI_STYLES.find((s) => s.id === styleId);
    if (!style) {
      return Response.json({ error: "Style not found" }, { status: 404 });
    }

    const transformedImage = await transformImageStyle(imageBase64, style);

    return Response.json({
      success: true,
      image: transformedImage,
      styleId,
    });
  } catch (error) {
    console.error("Transform error:", error);
    return Response.json(
      { error: "Failed to transform image" },
      { status: 500 }
    );
  }
}

export const maxDuration = 60;
