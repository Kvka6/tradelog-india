import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { message, language } = await req.json();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      reply: "AI is not configured yet. Please get a free Gemini API key from aistudio.google.com and add it to .env.local as GEMINI_API_KEY=your_key_here. Then restart the app.",
    });
  }

  async function callGemini() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `You are a helpful trading assistant for complete beginners in India.
${language || "Respond in English only."}
FORMATTING RULES - follow strictly:
- Plain text only. No asterisks, no hash signs, no bold markers, no markdown at all.
- Use numbered lists like: 1. 2. 3. or dashes like: - item
- Write in simple short sentences that anyone can understand.
- Always give a COMPLETE answer. Never leave an answer unfinished.
- Give direct answer first, then explain step by step.
- Use rupees (₹) and Indian examples (Groww, Zerodha, NSE, BSE).
- Explain any technical word immediately in plain language.
- Never recommend specific stocks (SEBI rule).`,
              },
            ],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2000,
          },
        }),
      }
    );
    clearTimeout(timeoutId);
    if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
    const data = await res.json();
    let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response received.";
    reply = reply
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/#{1,6}\s+/g, "")
      .replace(/`{1,3}(.*?)`{1,3}/gs, "$1")
      .replace(/^\s*[-•]\s+/gm, "- ")
      .trim();
    return reply;
  }

  try {
    let reply: string;
    try {
      reply = await callGemini();
    } catch (firstErr) {
      console.warn("Gemini first attempt failed, retrying...", firstErr);
      await new Promise(r => setTimeout(r, 2000));
      reply = await callGemini();
    }
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Gemini error:", err);
    return NextResponse.json({ reply: "Could not reach AI right now. Please try again in a few seconds." }, { status: 500 });
  }
}
