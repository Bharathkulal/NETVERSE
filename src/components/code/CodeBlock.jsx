import { useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import { Check, Copy } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Lightweight Prism.js syntax-highlighted code block with one-click copy.
 */
export function CodeBlock({
  code,
  language = 'javascript',
  title,
  badge,
  className,
}) {
  const [copied, setCopied] = useState(false);

  const highlighted = useMemo(() => {
    const grammar = Prism.languages[language] || Prism.languages.javascript;
    return Prism.highlight(code.trim(), grammar, language);
  }, [code, language]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-border bg-[#121417] text-[#E6E6E6] nv-shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          {title && (
            <span className="truncate font-mono text-xs text-white/70">{title}</span>
          )}
          {badge && (
            <span className="rounded-full border border-[#D4B982]/35 bg-[#D4B982]/12 px-2 py-0.5 text-[10px] font-medium text-[#D4B982] shrink-0">
              {badge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Code copied' : 'Copy code'}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#69B585]" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed nv-code-prism">
        <code dangerouslySetInnerHTML={{ __html: highlighted }} />
      </pre>
    </div>
  );
}
