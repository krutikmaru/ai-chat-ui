"use client";

import type React from "react";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { PromptInput } from "@/components/prompt-input";
import { useMobile } from "@/hooks/use-mobile";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useMobile();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <div className="sticky top-0 h-screen">
          <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-hidden">{children}</div>

        <PromptInput />
      </main>
    </div>
  );
}
