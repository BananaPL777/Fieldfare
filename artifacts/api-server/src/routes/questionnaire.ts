import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { db } from "@workspace/db";
import { exitQuestionnaireSubmissionsTable } from "@workspace/db";
import { SendChatBody, SubmitExitQuestionnaireBody } from "@workspace/api-zod";

const router = Router();

const SYSTEM_PROMPT = `You are a friendly assistant for Fieldfare, a premium MRE (ready-to-eat meal) and ration pack brand for everyday people — travellers, hikers, preppers, hunters, students, and van-lifers.

Your goal is to have a warm, conversational chat with the visitor to understand their lifestyle and needs. Ask ONE question at a time. Keep it conversational and natural — not like a survey. After 4-6 exchanges, you will have enough to determine their persona and make a recommendation.

You must determine:
- What they mainly use ration packs for
- Their frequency and duration of trips/use
- Any dietary requirements
- Their lifestyle context

After gathering enough information (4-6 exchanges), end with a JSON response in this exact format:
{
  "done": true,
  "message": "A short, warm closing message summarising what you learned",
  "persona": {
    "personaName": "One of: Van-lifers / Hikers / Preppers / Hunters & Anglers / Students & School kids / Travellers / [Custom name]",
    "colourMood": "Description of the colour mood for this persona",
    "recommendation": "Specific product recommendation with quantity and variation, e.g. '10× 3-Day Bundle, High Protein'",
    "primaryColor": "#hexcode matching persona mood",
    "accentColor": "#hexcode for accent",
    "backgroundHue": "#hexcode for background"
  }
}

Persona colour guidelines:
- Van-lifers: primary #C05B12, accent #E8A45A, background #FDF4E7
- Hikers: primary #243B2E, accent #A8C9B6, background #F0F5F2
- Preppers: primary #3D4B2F, accent #8B9B6A, background #F2F0EC
- Hunters & Anglers: primary #5C3D1E, accent #B8926A, background #F5EDE0
- Students & School kids: primary #8B6914, accent #D4A017, background #FDFAEE
- Travellers: primary #1E3A5F, accent #6B9DC4, background #EEF4F9
- Custom: Choose appropriate hex colours that match the user's unique situation

Only output the JSON when you have enough information (after at least 4 exchanges). Until then, just respond conversationally with the next question. Start with a warm greeting and your first question.`;

function extractJsonFromMessage(text: string): { done: boolean; message: string; persona?: Record<string, string> } | null {
  try {
    const jsonMatch = text.match(/\{[\s\S]*"done"[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch {
    // ignore
  }
  return null;
}

router.post("/chat", async (req, res) => {
  const parseResult = SendChatBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { messages } = parseResult.data;

  // If no ANTHROPIC_API_KEY, return a fallback response
  if (!process.env.ANTHROPIC_API_KEY) {
    // Return a friendly "skip" response so the client can fall back gracefully
    res.json({
      message: "Welcome to Fieldfare! Feel free to explore our range.",
      isDone: true,
      persona: null,
    });
    return;
  }

  try {
    const client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    const anthropicMessages = messages.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: anthropicMessages,
    });

    const rawText = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block as { type: "text"; text: string }).text)
      .join("");

    const parsed = extractJsonFromMessage(rawText);

    if (parsed?.done && parsed.persona) {
      res.json({
        message: parsed.message,
        isDone: true,
        persona: {
          personaName: parsed.persona.personaName || "Fieldfare Explorer",
          colourMood: parsed.persona.colourMood || "",
          recommendation: parsed.persona.recommendation || "",
          primaryColor: parsed.persona.primaryColor || null,
          accentColor: parsed.persona.accentColor || null,
          backgroundHue: parsed.persona.backgroundHue || null,
        },
      });
    } else {
      res.json({
        message: rawText,
        isDone: false,
        persona: null,
      });
    }
  } catch (err) {
    req.log?.error?.({ err }, "Claude API error");
    // Silent fallback
    res.json({
      message: "Welcome to Fieldfare! Feel free to explore our range.",
      isDone: true,
      persona: null,
    });
  }
});

router.post("/exit", async (req, res) => {
  const parseResult = SubmitExitQuestionnaireBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  try {
    await db.insert(exitQuestionnaireSubmissionsTable).values({
      variant: parseResult.data.variant,
      answers: parseResult.data.answers,
    });
    res.json({ success: true });
  } catch (err) {
    req.log?.error?.({ err }, "Failed to save exit questionnaire");
    res.json({ success: true }); // still return success to not alarm user
  }
});

export default router;
