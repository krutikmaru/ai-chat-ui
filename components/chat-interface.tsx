"use client";

import { useEffect, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { useMobile } from "@/hooks/use-mobile";
import type { Chat } from "@/lib/chat-data";

interface ChatInterfaceProps {
  chat: Chat;
}

export function ChatInterface({ chat }: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobile();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages]);

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="border-b border-border p-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          {isMobile && <MobileSidebar inline />}
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-foreground text-balance">
              {chat.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {chat.messages.length} messages •{" "}
              {chat.timestamp.toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4 max-w-4xl mx-auto pb-4">
          {chat.messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback className="bg-muted">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}

              <div
                className={`max-w-[70%] ${
                  message.role === "user" ? "order-1" : ""
                }`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-purple-600 text-white ml-auto"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <div className="whitespace-pre-wrap text-pretty text-sm leading-relaxed">
                    {message.content}
                  </div>
                </div>
                <div
                  className={`text-xs text-muted-foreground mt-1 ${
                    message.role === "user" ? "text-right" : "text-left"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>

              {message.role === "user" && (
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarFallback className="bg-purple-600 text-white">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
}
