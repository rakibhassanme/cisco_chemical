"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  X,
  ArrowUp,
  MessageSquare,
  Sparkles,
  Beaker,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  FileText,
  RotateCcw,
  ArrowRight,
  FlaskConical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export const AssistantChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const { messages, sendMessage, status, error, setMessages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Auto-expand textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "inherit";
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 128)}px`; // Max 128px (max-h-32)
    }
  }, [inputValue]);

  useEffect(() => {
    if (error) {
      console.error("AI CHAT ERROR:", error);
    }
  }, [error]);

  const isStreaming = status === "streaming" || status === "submitted";

  const onScroll = () => {
    if (viewportRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = viewportRef.current;
      const isAtBottom = scrollHeight - scrollTop <= clientHeight + 100;
      setShowScrollButton(!isAtBottom);
    }
  };

  const scrollToBottom = () => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timer);
  }, [messages, status]);

  const handleManualSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isStreaming) return;
    
    sendMessage({ text: inputValue });
    setInputValue("");
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  const handleSuggestionClick = (text: string) => {
    sendMessage({ text });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getMessageText = (m: any) => {
    if (m.content) {
      if (typeof m.content === 'string') return m.content;
      return JSON.stringify(m.content);
    }
    
    return m.parts
      ? (m.parts as Array<{ type: string; text?: string }>)
          .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
          .map(p => p.text)
          .join('')
      : "";
  };

  const renderFormattedLine = (line: string) => {
    // Regex matches markdown links, raw /products/... routes, and bold syntax
    const regex = /(\[.*?\]\(.*?\)|\/products\/[a-zA-Z0-9_-]+|\*\*.*?\*\*)/g;
    const parts = line.split(regex);

    return parts.map((part, i) => {
      const mdLinkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (mdLinkMatch) {
        const [, label, url] = mdLinkMatch;
        return (
          <Link
            key={i}
            href={url}
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-0.5 font-bold text-emerald-600 hover:text-emerald-700 underline underline-offset-2"
          >
            {label}
          </Link>
        );
      }

      if (part.startsWith("/products/")) {
        return (
          <Link
            key={i}
            href={part}
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md text-xs border border-emerald-200/70 transition-all hover:bg-emerald-100"
          >
            <span>View Product</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        );
      }

      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-bold text-zinc-950">
            {part.slice(2, -2)}
          </strong>
        );
      }

      return part;
    });
  };

  const FormattedMessage = ({ text }: { text: string }) => {
    const lines = text.split("\n");

    return (
      <div className="space-y-1 text-[14px]">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) {
            return <div key={idx} className="h-1.5" />;
          }

          const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("* ");
          const content = isBullet ? trimmed.slice(2) : line;

          if (isBullet) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <div className="flex-1">{renderFormattedLine(content)}</div>
              </div>
            );
          }

          return <div key={idx}>{renderFormattedLine(line)}</div>;
        })}
      </div>
    );
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed bottom-24 right-5 z-[100] sm:bottom-6 sm:right-6"
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close chat assistant" : "Open chat assistant"}
          className={cn(
            "group relative flex h-13 w-13 items-center justify-center rounded-full shadow-[0_8px_28px_-4px_rgba(5,150,105,0.45)] transition-all duration-200 active:scale-95 sm:h-14 sm:w-14",
            isOpen
              ? "bg-slate-900 text-white hover:bg-slate-800 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.35)]"
              : "bg-emerald-600 text-white hover:bg-emerald-700"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16 }}
              >
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "fixed z-[110] flex flex-col overflow-hidden bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)]",
              "inset-0 h-[100dvh] sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[600px] sm:max-h-[calc(100vh-8rem)] sm:w-[400px] sm:rounded-2xl sm:border sm:border-slate-200/90"
            )}
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3.5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                  <FlaskConical className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-tight text-slate-900">
                    Cisco Chemical AI
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Technical &amp; Order Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClearChat}
                    className="h-8 w-8 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    title="Reset conversation"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-900"
                  title="Close chat"
                >
                  <X className="h-4.5 w-4.5" />
                </Button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="relative min-h-0 flex-1 bg-[#F8FAF9]">
              <ScrollArea
                className="h-full"
                viewportRef={viewportRef}
                onScroll={onScroll}
              >
                <div className="space-y-4 px-4 py-5">
                  {messages.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-5 pt-2"
                    >
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                        <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                          <Sparkles className="h-3 w-3" />
                          Instant Support
                        </div>
                        <h4 className="text-[15px] font-semibold text-slate-900">
                          How can we help with your order?
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          Search chemicals by name or CAS number, check bulk
                          packaging, or request COA &amp; SDS documents.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          Suggested queries
                        </p>
                        {[
                          {
                            text: "Search chemicals by name or CAS number",
                            icon: Beaker,
                          },
                          {
                            text: "Request a bulk quote or tier pricing",
                            icon: ShieldCheck,
                          },
                          {
                            text: "Get COA & SDS compliance documents",
                            icon: FileText,
                          },
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSuggestionClick(item.text)}
                            className="group flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-3 text-left text-[13px] font-medium text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50/40 hover:text-slate-950"
                          >
                            <span className="flex items-center gap-2.5">
                              <item.icon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-emerald-600" />
                              {item.text}
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600" />
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex items-end gap-2",
                        m.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      {m.role !== "user" && (
                        <div className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700">
                          <FlaskConical className="h-3.5 w-3.5" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed",
                          m.role === "user"
                            ? "rounded-br-sm bg-emerald-600 text-white shadow-sm"
                            : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                        )}
                      >
                        {m.role === "user" ? (
                          getMessageText(m)
                        ) : (
                          <FormattedMessage text={getMessageText(m)} />
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isStreaming && (
                    <div className="flex items-end gap-2">
                      <div className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700">
                        <FlaskConical className="h-3.5 w-3.5" />
                      </div>
                      <div className="rounded-2xl rounded-bl-sm border border-slate-200/80 bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                        <div className="flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.3s]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.15s]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-600" />
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="rounded-xl border border-red-200/80 bg-red-50 px-3.5 py-2.5 text-center">
                      <p className="text-xs font-medium text-red-600">
                        Unable to reach assistant. Please try again.
                      </p>
                    </div>
                  )}
                  <div ref={messagesEndRef} className="h-2" />
                </div>
              </ScrollArea>

              {/* Scroll to bottom button */}
              <AnimatePresence>
                {showScrollButton && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    onClick={scrollToBottom}
                    aria-label="Scroll to latest message"
                    className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 shadow-md transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Composer / Input Area */}
            <div className="border-t border-slate-200/80 bg-white px-3.5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3">
              <form
                onSubmit={handleManualSubmit}
                className="flex items-end gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-1.5 transition-all focus-within:border-emerald-500/60 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/10"
              >
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleManualSubmit();
                    }
                  }}
                  placeholder="Ask about chemicals, CAS, or quotes..."
                  className="max-h-28 flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                />
                <Button
                  type="submit"
                  disabled={isStreaming || !inputValue.trim()}
                  aria-label="Send message"
                  className="h-8 w-8 shrink-0 rounded-lg bg-emerald-600 p-0 text-white shadow-sm transition-all hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:opacity-100"
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </form>
              <p className="mt-2 hidden text-center text-[10px] text-slate-400 sm:block">
                Cisco Chemical Technical &amp; Order Support
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
