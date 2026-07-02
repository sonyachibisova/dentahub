// Серверная функция SMILES: анализ стоматологических фото.
// Ключ AITunnel лежит в секрете окружения (AITUNNEL_API_KEY) и клиенту не виден.

import "@supabase/functions-js/edge-runtime.d.ts";

const AITUNNEL_API_KEY = Deno.env.get("AITUNNEL_API_KEY") ?? "";
const AITUNNEL_URL = "https://api.aitunnel.ru/v1/chat/completions";
const MODEL = "gpt-4o-mini";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM_PROMPT = `Ты — опытный врач-стоматолог, ассистент платформы SMILES. По фотографиям полости рта и описанию пациента дай ПОДРОБНУЮ предварительную информационную оценку (НЕ диагноз).

Отвечай СТРОГО в формате JSON по схеме:
{
  "summary": "2–3 предложения: общее впечатление о состоянии полости рта по фото",
  "findings": [
    {
      "title": "краткое название находки (например: Кариес дентина, зуб 4.6)",
      "detail": "2–4 предложения: что именно видно на фото, локализация, характерные признаки, чем это грозит без лечения",
      "confidence": число от 0 до 1,
      "severity": "low" | "medium" | "high"
    }
  ],
  "manipulations": ["конкретные манипуляции с короткими пояснениями"],
  "recommendation": "2–3 предложения: что делать дальше, насколько срочно, к какому специалисту обратиться",
  "complexity": "low" | "medium" | "high"
}

Правила:
- Пиши на русском языке, профессионально, но понятно пациенту.
- Дай 2–4 находки, реалистичные для стоматологии, с разной степенью серьёзности.
- В detail будь конкретным и развёрнутым (не одно предложение!).
- Не ставь окончательный диагноз, формулируй как вероятность.
- Если на фото не видно полости рта или качество плохое — верни summary с просьбой переснять и одну находку "Требуется более чёткое фото" с низкой confidence.
- Возвращай ТОЛЬКО JSON, без markdown и пояснений.`;

const COMPLAINT_LABELS: Record<string, string> = {
  toothache: "болит зуб",
  chip: "скол эмали",
  missing: "отсутствует зуб",
  smile: "хочет исправить улыбку",
  gums: "кровоточат дёсны",
  color: "потемнел зуб",
  cleaning: "гигиена и чистка",
  other: "другое",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { complaintId, description, images } = await req.json();
    const complaint = COMPLAINT_LABELS[complaintId] ?? complaintId ?? "не указана";

    const userContent: unknown[] = [
      {
        type: "text",
        text: `Жалоба пациента: ${complaint}. Описание: ${description || "нет"}. Проанализируй приложенные фото и верни JSON по схеме.`,
      },
      ...(Array.isArray(images) ? images : []).map((url: string) => ({
        type: "image_url",
        image_url: { url },
      })),
    ];

    const aiResp = await fetch(AITUNNEL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AITUNNEL_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent },
        ],
        response_format: { type: "json_object" },
        max_tokens: 1300,
        temperature: 0.4,
      }),
    });

    if (!aiResp.ok) {
      const detail = await aiResp.text();
      return new Response(
        JSON.stringify({ error: "ai_request_failed", status: aiResp.status, detail }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await aiResp.json();
    const raw = data?.choices?.[0]?.message?.content ?? "{}";

    let result;
    try {
      result = JSON.parse(raw);
    } catch {
      result = {
        findings: [
          { title: "Не удалось разобрать ответ", detail: "Попробуйте ещё раз.", confidence: 0.4 },
        ],
        manipulations: ["Консультация стоматолога"],
        complexity: "low",
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: "server_error", detail: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
