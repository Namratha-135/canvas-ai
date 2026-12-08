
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

    const falError = error as {
      status?: number;
      body?: { detail?: string };
    };

    const isInsufficientBalance =
      falError.status === 403 &&
      falError.body?.detail?.includes("Exhausted balance");

    return Response.json(
      {
        error: isInsufficientBalance
          ? "Live image generation is unavailable because your fal.ai account has no remaining balance. Please use Demo Mode for now."
          : error instanceof Error
          ? error.message || "Image generation failed."
          : "Image generation failed.",
      },
      { status: isInsufficientBalance ? 403 : 500 }
    );
  }
}

