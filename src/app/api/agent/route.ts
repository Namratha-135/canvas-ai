
import { fal } from "@fal-ai/client";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    if (!process.env.FAL_KEY) {
      return Response.json(
        { error: "FAL_KEY is missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const prompt = body.prompt?.trim();

    if (!prompt) {
      return Response.json(
        { error: "Please enter a prompt." },
        { status: 400 }
      );
    }

    // Generate an image using fal's Model API
    const result = await fal.subscribe("fal-ai/flux/dev", {
      input: {
        prompt,
        image_size: "square_hd",
      },
      logs: true,
    });

    const imageUrl = result.data.images?.[0]?.url;

    if (!imageUrl) {
      throw new Error("The model did not return an image.");
    }

    return Response.json({
      imageUrl,
      message: "Your image was generated successfully!",
    });

  } catch (error) {
    console.error("fal image generation error:", error);

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Image generation failed.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({
    status: "API is working",
    falKeyConfigured: Boolean(process.env.FAL_KEY),
  });
}