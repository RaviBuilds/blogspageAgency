"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WebDesignChatTriggerProps {
  label: string;
  variant?: "hero" | "primary" | "outline" | "card";
  className?: string;
  showSparkle?: boolean;
  showArrow?: boolean;
}

export function WebDesignChatTrigger({
  label,
  variant = "primary",
  className,
  showArrow = true,
}: WebDesignChatTriggerProps) {
  const openChat = () => {
    window.dispatchEvent(new Event("open-ai-chat"));
  };

  if (variant === "hero") {
    return (
      <Button
        onClick={openChat}
        size="lg"
        className={cn(
          "group h-12 rounded-full bg-foreground px-7 text-sm font-semibold text-background transition-colors duration-200 hover:bg-foreground/90",
          className
        )}
      >
        <span>{label}</span>
        {showArrow && (
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </Button>
    );
  }

  if (variant === "card") {
    return (
      <Button
        onClick={openChat}
        size="lg"
        className={cn(
          "group h-12 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90",
          className
        )}
      >
        <span>{label}</span>
        {showArrow && (
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </Button>
    );
  }

  if (variant === "outline") {
    return (
      <Button
        onClick={openChat}
        variant="outline"
        size="default"
        className={cn(
          "group rounded-full border-border bg-card px-5 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-border-strong hover:bg-background-subtle",
          className
        )}
      >
        <span>{label}</span>
        {showArrow && (
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </Button>
    );
  }

  return (
    <Button
      onClick={openChat}
      className={cn(
        "group rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-colors duration-200 hover:bg-foreground/90",
        className
      )}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </Button>
  );
}
