import { NextRequest, NextResponse } from "next/server";
import {
  buildLocalRagReply,
  retrieveRelevantChunks,
} from "@/lib/portfolioRag";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { messages?: ChatMessage[] };
    const messages = body.messages ?? [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content?.trim() ??
      "";

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "Message content is required." },
        { status: 400 }
      );
    }

    const retrieved = retrieveRelevantChunks(lastUserMessage, 3);
    const contextText = retrieved
      .map((c) => `[${c.title}]: ${c.content}`)
      .join("\n\n");

    const systemInstruction = `You are Dev Maheshwari's concise, helpful AI portfolio assistant. Answer questions about Dev's projects, tech stack, experience, education, and contact details using ONLY the retrieved portfolio context below. Keep answers crisp (2-4 short sentences or bullet points).

Retrieved Context:
${contextText}`;

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: messages.slice(-6).map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
          }),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return NextResponse.json({
            reply: text,
            sources: retrieved.map((c) => ({ title: c.title, href: c.href })),
            mode: "gemini",
          });
        }
      }
    }

    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemInstruction },
            ...messages.slice(-6),
          ],
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          return NextResponse.json({
            reply: text,
            sources: retrieved.map((c) => ({ title: c.title, href: c.href })),
            mode: "openai",
          });
        }
      }
    }

    // Local RAG fallback (works out-of-the-box without external API keys)
    const reply = buildLocalRagReply(lastUserMessage, retrieved);
    return NextResponse.json({
      reply,
      sources: retrieved.map((c) => ({ title: c.title, href: c.href })),
      mode: "local-rag",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process chat request." },
      { status: 500 }
    );
  }
}
