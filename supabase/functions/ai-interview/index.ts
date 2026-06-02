import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const GEMINI_MODEL = "gemini-2.5-flash-lite";

type GenerateQuestionBody = {
  action: "generate_question";
  topic?: string;
  category?: string;
  difficulty?: string;
  roleLevel?: string;
};

type EvaluateAnswerBody = {
  action: "evaluate_answer";
  question?: string;
  answer?: string;
  topic?: string;
  category?: string;
  difficulty?: string;
  roleLevel?: string;
};

type AIResult<TResult extends Record<string, unknown>> =
  | { result: TResult; status: number; error?: never }
  | { error: string; status: number; result?: never };

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const hasValidPublishableKey = (req: Request) => {
  const apiKey = req.headers.get("apikey");
  if (!apiKey) return false;

  const publishableKeys = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (publishableKeys) {
    try {
      return Object.values(JSON.parse(publishableKeys) as Record<string, string>).includes(apiKey);
    } catch (error) {
      console.error("ai-interview could not parse SUPABASE_PUBLISHABLE_KEYS:", error);
      return false;
    }
  }

  return apiKey === Deno.env.get("SUPABASE_ANON_KEY");
};

const sanitizeStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean);
};

const clampScore = (value: unknown) => {
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) return 0;
  return Math.max(0, Math.min(100, Math.round(numeric)));
};

const getGeminiJson = (data: Record<string, unknown>) => {
  const candidates = data.candidates as
    | Array<{ content?: { parts?: Array<{ text?: string }> } }>
    | undefined;
  const text = candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();

  if (!text) throw new Error("Gemini response did not include text output");
  return JSON.parse(text);
};

const callInterviewAI = async <TResult extends Record<string, unknown>>({
  systemPrompt,
  userPrompt,
  responseSchema,
}: {
  systemPrompt: string;
  userPrompt: string;
  responseSchema: Record<string, unknown>;
}): Promise<AIResult<TResult>> => {
  const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
  console.log("ai-interview GEMINI_API_KEY exists:", Boolean(GEMINI_API_KEY));
  if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: {
      "x-goog-api-key": GEMINI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: userPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.35,
        responseMimeType: "application/json",
        responseSchema,
      },
    }),
  });

  console.log("ai-interview Gemini response status:", response.status);

  if (!response.ok) {
    const text = await response.text();
    console.error("ai-interview Gemini error body:", text);

    if (response.status === 429) {
      return { error: "Rate limited. Please try again shortly.", status: 429 };
    }
    if (response.status === 400) {
      return { error: "Gemini request was rejected. Check the prompt or schema.", status: 400 };
    }
    if (response.status === 401 || response.status === 403) {
      return { error: "Gemini API key is missing, invalid, or not allowed.", status: response.status };
    }

    console.error("ai-interview Gemini error:", response.status, text);
    return { error: "AI service error", status: 500 };
  }

  const data = await response.json();
  return { result: getGeminiJson(data) as TResult, status: 200 };
};

const generateQuestion = async (body: GenerateQuestionBody) => {
  const topic = body.topic?.trim();
  const category = body.category?.trim();
  const difficulty = body.difficulty?.trim();
  const roleLevel = body.roleLevel?.trim();

  if (!topic || !category || !difficulty || !roleLevel) {
    return jsonResponse({ error: "topic, category, difficulty, and roleLevel are required" }, 400);
  }

  const responseSchema = {
    type: "OBJECT",
    properties: {
      question: { type: "STRING" },
      expectedPoints: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Key points a strong answer should cover.",
      },
      hint: { type: "STRING" },
    },
    required: ["question", "expectedPoints", "hint"],
    propertyOrdering: ["question", "expectedPoints", "hint"],
  };

  const ai = await callInterviewAI<{
    question?: unknown;
    expectedPoints?: unknown;
    hint?: unknown;
  }>({
    systemPrompt:
      "You are an expert technical interview coach. Generate practical, role-appropriate interview questions. Keep questions clear and focused. Return only structured tool output.",
    userPrompt: [
      `Topic: ${topic}`,
      `Category: ${category}`,
      `Difficulty: ${difficulty}`,
      `Role level: ${roleLevel}`,
      "Generate one interview question, 4-7 expected answer points, and one concise hint.",
    ].join("\n"),
    responseSchema,
  });

  if (ai.error) return jsonResponse({ error: ai.error }, ai.status);

  return jsonResponse({
    question: String(ai.result.question ?? ""),
    expectedPoints: sanitizeStringArray(ai.result.expectedPoints),
    hint: String(ai.result.hint ?? ""),
  });
};

const evaluateAnswer = async (body: EvaluateAnswerBody) => {
  const question = body.question?.trim();
  const answer = body.answer?.trim();
  const topic = body.topic?.trim();
  const category = body.category?.trim();
  const difficulty = body.difficulty?.trim();
  const roleLevel = body.roleLevel?.trim();

  if (!question || !answer || !topic || !category || !difficulty || !roleLevel) {
    return jsonResponse(
      { error: "question, answer, topic, category, difficulty, and roleLevel are required" },
      400,
    );
  }

  if (answer.length < 20) {
    return jsonResponse({ error: "Answer is too short to evaluate" }, 400);
  }

  const responseSchema = {
    type: "OBJECT",
    properties: {
      score: { type: "NUMBER", description: "Integer score from 0 to 100." },
      strengths: { type: "ARRAY", items: { type: "STRING" } },
      weaknesses: { type: "ARRAY", items: { type: "STRING" } },
      missingPoints: { type: "ARRAY", items: { type: "STRING" } },
      improvedAnswer: { type: "STRING" },
      followUpQuestion: { type: "STRING" },
    },
    required: ["score", "strengths", "weaknesses", "missingPoints", "improvedAnswer", "followUpQuestion"],
    propertyOrdering: ["score", "strengths", "weaknesses", "missingPoints", "improvedAnswer", "followUpQuestion"],
  };

  const ai = await callInterviewAI<{
    score?: unknown;
    strengths?: unknown;
    weaknesses?: unknown;
    missingPoints?: unknown;
    improvedAnswer?: unknown;
    followUpQuestion?: unknown;
  }>({
    systemPrompt:
      "You are an expert technical interview coach. Evaluate answers fairly for the requested role level. Be specific, constructive, and concise. Return only structured tool output.",
    userPrompt: [
      `Topic: ${topic}`,
      `Category: ${category}`,
      `Difficulty: ${difficulty}`,
      `Role level: ${roleLevel}`,
      `Question: ${question}`,
      `Candidate answer: ${answer}`,
      "Return a score, strengths, weaknesses, missing points, an improved answer, and one follow-up question.",
    ].join("\n\n"),
    responseSchema,
  });

  if (ai.error) return jsonResponse({ error: ai.error }, ai.status);

  return jsonResponse({
    score: clampScore(ai.result.score),
    strengths: sanitizeStringArray(ai.result.strengths),
    weaknesses: sanitizeStringArray(ai.result.weaknesses),
    missingPoints: sanitizeStringArray(ai.result.missingPoints),
    improvedAnswer: String(ai.result.improvedAnswer ?? ""),
    followUpQuestion: String(ai.result.followUpQuestion ?? ""),
  });
};

serve(async (req) => {
  console.log("ai-interview request entered");
  console.log("ai-interview method:", req.method);

  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    if (!hasValidPublishableKey(req)) return jsonResponse({ error: "Unauthorized" }, 401);

    const body = (await req.json()) as GenerateQuestionBody | EvaluateAnswerBody;
    console.log("ai-interview action:", "action" in body ? body.action : undefined);

    if (body.action === "generate_question") return await generateQuestion(body);
    if (body.action === "evaluate_answer") return await evaluateAnswer(body);

    return jsonResponse({ error: "Unsupported action" }, 400);
  } catch (error) {
    if (error instanceof Error) {
      console.error("ai-interview caught exception:", {
        message: error.message,
        stack: error.stack,
      });
    } else {
      console.error("ai-interview caught non-error exception:", error);
    }
    return jsonResponse({ error: error instanceof Error ? error.message : "Unknown error" }, 500);
  }
});
