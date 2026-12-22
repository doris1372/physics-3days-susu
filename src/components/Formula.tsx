import React, { useMemo } from 'react';
import katex from 'katex';

interface FormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const Formula: React.FC<FormulaProps> = ({ latex, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return '';
    }
  }, [latex, display]);

  if (!html) {
    return <code className="font-mono-num text-sm">{latex}</code>;
  }

  return (
    <span
      className={`${display ? 'formula-display inline-block overflow-x-auto max-w-full' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders lightweight inline markdown: **bold** and $inline KaTeX math$, plus newlines.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    const tokens: { type: 'text' | 'bold' | 'math' | 'br'; content: string }[] = [];
    const lines = text.split('\n');
    lines.forEach((line, lineIdx) => {
      if (lineIdx > 0) tokens.push({ type: 'br', content: '' });
      const regex = /(\*\*[^*]+\*\*|\$[^$]+\$)/g;
      let lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = regex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          tokens.push({ type: 'text', content: line.slice(lastIndex, match.index) });
        }
        const token = match[0];
        if (token.startsWith('**') && token.endsWith('**')) {
          tokens.push({ type: 'bold', content: token.slice(2, -2) });
        } else if (token.startsWith('$') && token.endsWith('$')) {
          tokens.push({ type: 'math', content: token.slice(1, -1) });
        }
        lastIndex = regex.lastIndex;
      }
      if (lastIndex < line.length) {
        tokens.push({ type: 'text', content: line.slice(lastIndex) });
      }
    });
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((p, idx) => {
        if (p.type === 'br') return <br key={idx} />;
        if (p.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-ink">
              <RichText text={p.content} />
            </strong>
          );
        }
        if (p.type === 'math') {
          return <Formula key={idx} latex={p.content} />;
        }
        return <React.Fragment key={idx}>{p.content}</React.Fragment>;
      })}
    </span>
  );
};
