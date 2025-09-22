"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Menu,
  Search,
  MessageSquare,
  Plus,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getChatGroups } from "@/lib/chat-data";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function Sidebar({ isOpen, onToggle, className }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const chatGroups = getChatGroups();

  const filteredGroups = chatGroups
    .map((group) => ({
      ...group,
      chats: group.chats.filter((chat) =>
        chat.title.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((group) => group.chats.length > 0);

  const handleChatClick = (chatId: string) => {
    router.push(`/chat/${chatId}`);
  };

  const handleNewChat = () => {
    router.push("/");
  };

  return (
    <div
      className={cn(
        "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
        isOpen ? "w-80" : "w-16",
        "md:relative md:translate-x-0",
        !isOpen && "md:w-16",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <div
          className={cn(
            "flex items-center gap-3 transition-opacity duration-200",
            !isOpen && "hidden opacity-0 md:opacity-0"
          )}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg text-sidebar-foreground">
              AI Chat
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent z-50"
        >
          {isOpen ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <Button
          onClick={handleNewChat}
          className={cn(
            "w-full justify-start gap-3 bg-primary hover:bg-primary/90 text-primary-foreground",
            !isOpen && "px-2 justify-center"
          )}
        >
          <Plus className="h-4 w-4 flex-shrink-0" />
          {isOpen && <span>New Chat</span>}
        </Button>
      </div>

      {/* Search Bar */}
      {isOpen && (
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
      )}

      {/* Chat History */}
      <ScrollArea className="flex-1 px-2">
        {isOpen ? (
          <div className="space-y-6 pb-4">
            {filteredGroups.map((group) => (
              <div key={group.label} className="space-y-2">
                <h3 className="px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {group.label}
                </h3>
                <div className="space-y-1">
                  {group.chats.map((chat) => (
                    <Button
                      key={chat.id}
                      variant="ghost"
                      onClick={() => handleChatClick(chat.id)}
                      className={cn(
                        "w-full justify-start h-auto p-3 text-left hover:bg-sidebar-accent text-sidebar-foreground",
                        pathname === `/chat/${chat.id}` && "bg-sidebar-accent"
                      )}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <MessageSquare className="h-4 w-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate text-balance">
                            {chat.title}
                          </p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2 py-4">
            {chatGroups
              .flatMap((group) => group.chats)
              .slice(0, 8)
              .map((chat) => (
                <Button
                  key={chat.id}
                  variant="ghost"
                  size="icon"
                  onClick={() => handleChatClick(chat.id)}
                  className={cn(
                    "w-12 h-12 mx-auto hover:bg-sidebar-accent text-sidebar-foreground",
                    pathname === `/chat/${chat.id}` && "bg-sidebar-accent"
                  )}
                  title={chat.title}
                >
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </Button>
              ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
