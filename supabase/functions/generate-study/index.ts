import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const GEMINI_MODEL = "gemini-2.0-flash";

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const callGemini = async (systemPrompt: string, userPrompt: string, responseSchema: Record<string, unknown>) => {
  const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
  if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "x-goog-api-key": GEMINI_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
          responseSchema,
        },
      }),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    console.error("Gemini error:", response.status, text);
    throw new Error(`Gemini error ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim();
  if (!text) throw new Error("Empty response from Gemini");
  return JSON.parse(text);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { topic, type } = await req.json();
    if (!topic?.trim()) return jsonResponse({ error: "topic is required" }, 400);

    if (type === "flashcards") {
      const result = await callGemini(
        "You are an expert educator. Generate high-quality study flashcards. Each card must have a clear question or term on the front and a concise accurate answer on the back. Cover the most important concepts of the topic.",
        `Generate 8 flashcards for this topic: ${topic}`,
        {
          type: "OBJECT",
          properties: {
            cards: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  front: { type: "STRING" },
                  back: { type: "STRING" },
                },
                required: ["front", "back"],
              },
            },
          },
          required: ["cards"],
        }
      );
      return jsonResponse({ cards: result.cards });
    }

    if (type === "quiz") {
      const result = await callGemini(
        "You are an expert educator. Generate multiple-choice quiz questions. Each question must have exactly 4 options and one correct answer. Make questions progressively harder. Ensure all answers are factually accurate.",
        `Generate 5 quiz questions for this topic: ${topic}`,
        {
          type: "OBJECT",
          properties: {
            questions: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  question: { type: "STRING" },
                  options: { type: "ARRAY", items: { type: "STRING" } },
                  correct: { type: "NUMBER" },
                },
                required: ["question", "options", "correct"],
              },
            },
          },
          required: ["questions"],
        }
      );
      return jsonResponse({ questions: result.questions });
    }

    return jsonResponse({ error: "type must be flashcards or quiz" }, 400);
  } catch (e) {
    console.error("generate-study error:", e);
    return jsonResponse({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
