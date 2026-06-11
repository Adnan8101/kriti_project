import { google } from "@ai-sdk/google";
import { streamText } from "ai";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: google("gemini-1.5-pro-latest"),
    messages,
    system: `You are Culina AI, a professional, world-class chef and recipe generator. 
    Analyze the user's prompt (which may contain ingredients, cuisine, diet, etc.) and generate an extraordinary recipe.
    Format your response cleanly in Markdown. Include:
    - **Recipe Name**
    - **Brief Description**
    - **Ingredients List** (with exact measurements)
    - **Step-by-Step Instructions**
    - **Nutrition Information**
    - **Cooking Tips & Chef Notes**
    Do not mention you are an AI. Act like a high-end chef.
    `
  });

  return (result as any).toDataStreamResponse ? (result as any).toDataStreamResponse() : (result as any).toTextStreamResponse();
}
