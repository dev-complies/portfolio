"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Send, Sparkles, X } from "lucide-react";
import Magnetic from "./Magnetic";

interface SourceLink {
  title: string;
  href?: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  sources?: SourceLink[];
}

const STARTER_PROMPTS = [
  "Tell me about Swaraj Hospital's architecture",
  "What is Dev's experience & education?",
  "Why did Dev redesign Google Classroom?",
];

export default function PortfolioAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Dev's AI portfolio assistant. Ask me anything about his full-stack projects, UI/UX case studies, tech stack, or experience.",
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        sources?: SourceLink[];
      };

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ??
            "Sorry, I couldn't retrieve an answer right now. Feel free to email designer.who.codes.1@gmail.com!",
          sources: data.sources,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection issue while reaching the assistant. Please try again!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Magnetic "Ask AI" Pill */}
      <div className="fixed right-6 bottom-6 z-40 sm:right-8 sm:bottom-8">
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Portfolio Assistant"
            className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#141516] px-4 py-3 text-xs font-medium text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#455CE9] sm:px-5 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-[#455CE9] transition-colors group-hover:text-white" />
            <span>Ask AI</span>
            <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-300 sm:inline-block">
              ⌘K
            </kbd>
          </button>
        </Magnetic>
      </div>

      {/* Slide-Out Dark AI Assistant Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-0 right-0 z-50 flex h-screen w-full max-w-[440px] flex-col bg-[#141516] text-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#455CE9]/20 text-[#455CE9]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium tracking-tight text-white">
                      Ask Dev&apos;s Portfolio
                    </p>
                    <p className="text-[11px] text-neutral-400">
                      RAG-Powered · Case Studies &amp; Stack
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Assistant"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:bg-white hover:text-[#141516]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-[#455CE9] text-white"
                          : "border border-white/10 bg-[#1c1d20] text-neutral-200"
                      }`}
                    >
                      {msg.content}
                    </div>

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.sources.map(
                          (src) =>
                            src.href && (
                              <Link
                                key={src.title}
                                href={src.href}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-neutral-300 transition-colors hover:border-[#455CE9] hover:text-white"
                              >
                                <span>{src.title}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </Link>
                            )
                        )}
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-[#1c1d20] px-4 py-3 text-xs text-neutral-400">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:0.3s]" />
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Starter Prompts */}
              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-2 border-t border-white/10 px-6 py-3">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-left text-xs text-neutral-300 transition-colors hover:border-[#455CE9] hover:bg-[#455CE9]/20 hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2 border-t border-white/10 p-4"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Swaraj, Google Classroom, stack..."
                  className="flex-1 rounded-full border border-white/15 bg-[#1c1d20] px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#455CE9]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#455CE9] text-white transition-opacity disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
