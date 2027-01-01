import { memo, useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathBlock = memo(function MathBlock({
  latex,
  displayMode = false,
  className = '',
}: MathBlockProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      className={`katex-keep ${displayMode ? 'block my-2 overflow-x-auto py-1' : 'inline-block align-middle'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing $...$ or $$...$$ inline/display LaTeX segments.
 * Keeps prose inheriting Handwriting Mode when active while equations stay crisp KaTeX.
 */
type RichToken =
  | { type: 'text'; content: string }
  | { type: 'bold'; content: string }
  | { type: 'inline'; content: string }
  | { type: 'display'; content: string };

/** Tokenizes display math ($$...$$), inline math ($...$), and bold spans (**...**) containing inline math. */
function tokenizeRichText(text: string, allowBold = true): RichToken[] {
  const tokens: RichToken[] = [];
  let i = 0;
  let textStart = 0;

  const flushText = (end: number) => {
    if (end > textStart) {
      tokens.push({ type: 'text', content: text.slice(textStart, end) });
    }
  };

  while (i < text.length) {
    if (text.startsWith('$$', i)) {
      const close = text.indexOf('$$', i + 2);
      if (close !== -1) {
        flushText(i);
        tokens.push({ type: 'display', content: text.slice(i + 2, close).trim() });
        i = close + 2;
        textStart = i;
        continue;
      }
    }

    if (text[i] === '$') {
      const nl = text.indexOf('\n', i + 1);
      const close = text.indexOf('$', i + 1);
      if (close !== -1 && (nl === -1 || close < nl) && close > i + 1) {
        flushText(i);
        tokens.push({ type: 'inline', content: text.slice(i + 1, close).trim() });
        i = close + 1;
        textStart = i;
        continue;
      }
    }

    if (allowBold && text.startsWith('**', i)) {
      let j = i + 2;
      let closeIdx = -1;
      while (j < text.length && text[j] !== '\n') {
        if (text.startsWith('$$', j)) break;
        if (text[j] === '$') {
          const mathEnd = text.indexOf('$', j + 1);
          const lineEnd = text.indexOf('\n', j + 1);
          if (mathEnd !== -1 && (lineEnd === -1 || mathEnd < lineEnd)) {
            j = mathEnd + 1;
            continue;
          }
        }
        if (text.startsWith('**', j) && j > i + 2) {
          closeIdx = j;
          break;
        }
        j += 1;
      }
      if (closeIdx !== -1) {
        flushText(i);
        tokens.push({ type: 'bold', content: text.slice(i + 2, closeIdx) });
        i = closeIdx + 2;
        textStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushText(text.length);
  return tokens;
}

function renderTokens(tokens: RichToken[], keyPrefix = 'rt'): React.ReactNode {
  return tokens.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.type === 'text') {
      return <span key={key}>{part.content}</span>;
    }
    if (part.type === 'bold') {
      const inner = tokenizeRichText(part.content, false);
      return (
        <strong key={key} className="font-semibold text-[var(--text-primary)]">
          {renderTokens(inner, key)}
        </strong>
      );
    }
    return (
      <MathBlock
        key={key}
        latex={part.content}
        displayMode={part.type === 'display'}
      />
    );
  });
}

export const RichMathText = memo(function RichMathText({
  text,
  className = '',
}: RichMathTextProps) {
  const tokens = useMemo(() => tokenizeRichText(text, true), [text]);
  return <span className={className}>{renderTokens(tokens)}</span>;
});
