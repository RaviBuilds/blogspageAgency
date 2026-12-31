import { highlightCode, getBadgeLabel } from "@/lib/highlight";
import { CopyButton } from "./CopyButton";

type CodeBlockProps = {
  language?: string;
  code?: string;
  filename?: string;
};

export async function CodeBlock({ language, code, filename }: CodeBlockProps) {
  if (!code) return null;

  const badgeLabel = getBadgeLabel(language);
  const highlightedHtml = await highlightCode(code, language || "text");

  return (
    <div
      className="dark not-prose my-10 overflow-hidden rounded-md border border-[#F3EFE6]/14 bg-[#0F1011]"
      role="region"
      aria-label={`Code snippet${language ? ` in ${badgeLabel}` : ""}`}
    >
      <div className="flex items-center justify-between border-b border-[#F3EFE6]/14 bg-[#18191B] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-[2px] border border-[#F3EFE6]/14 bg-[#0F1011] px-2 py-0.5 font-mono text-[11px] font-medium uppercase leading-5 tracking-[0.08em] text-[#A39E93]">
            {badgeLabel}
          </span>
          {filename ? (
            <span className="font-mono text-xs text-[#A39E93]">
              {filename}
            </span>
          ) : null}
        </div>
        <CopyButton code={code} />
      </div>
      <div
        className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    </div>
  );
}
