"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Sidebar } from "./sidebar";

interface MobileSidebarProps {
  children?: React.ReactNode;
  inline?: boolean;
}

export function MobileSidebar({
  children,
  inline = false,
}: MobileSidebarProps) {
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={
            inline
              ? // Inline positioning for chat pages
                "h-8 w-8 text-muted-foreground hover:bg-accent"
              : // Fixed positioning for home page
                "md:hidden fixed top-4 left-4 z-50 h-10 w-10 bg-background/80 backdrop-blur-sm border border-border hover:bg-accent"
          }
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-80">
        <Sidebar isOpen={true} onToggle={handleToggle} />
      </SheetContent>
    </Sheet>
  );
}
