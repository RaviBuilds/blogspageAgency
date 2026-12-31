"use client";

import { ArrowRight } from "lucide-react";

export function ContactChatTrigger() {
  const openChat = () => {
    window.dispatchEvent(new Event("open-ai-chat"));
  };

  return (
    <button
      type="button"
      onClick={openChat}
      className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-vermilion px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-vermilion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      Talk to Sweety
      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
    </button>
  );
}
