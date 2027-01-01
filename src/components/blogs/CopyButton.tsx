"use client";

import { useState, useCallback } from "react";
import { Check, Copy } from "lucide-react";

type CopyButtonProps = {
  code: string;
};

export function CopyButton({ code }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy code to clipboard"}
      className="flex min-h-11 items-center gap-1.5 rounded-[2px] px-2 py-1 font-mono text-xs font-medium text-[#A39E93] transition-colors hover:text-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {copied ? (
        <>
          <Check aria-hidden className="size-3.5" />
          Copied!
        </>
      ) : (
        <>
          <Copy aria-hidden className="size-3.5" />
          Copy
        </>
      )}
    </button>
  );
}
