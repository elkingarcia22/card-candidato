import type { ReactNode } from 'react';

/**
 * Renders the light markdown that the evaluation service emits (**bold**,
 * *italic*, "- " bullets) as React nodes. Never uses innerHTML: the feedback
 * body is model-generated text and must not be able to inject markup.
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;

function inline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(INLINE).filter(Boolean).map((chunk, i) => {
    const key = `${keyPrefix}-${i}`;
    if (chunk.startsWith('**') && chunk.endsWith('**')) {
      return <strong key={key}>{chunk.slice(2, -2)}</strong>;
    }
    if (chunk.startsWith('*') && chunk.endsWith('*') && chunk.length > 2) {
      return <em key={key}>{chunk.slice(1, -1)}</em>;
    }
    return <span key={key}>{chunk}</span>;
  });
}

/** Splits on newlines and on inline "- " separators the service also produces. */
function toLines(raw: string): string[] {
  return raw
    .replace(/\s+-\s+(?=\*\*)/g, '\n- ')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

export function RichText({ value }: { value: string }) {
  const lines = toLines(value);
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul className="rich-text__list" key={`ul-${blocks.length}`}>
        {bullets.map((b, i) => (
          <li key={i}>{inline(b, `li-${blocks.length}-${i}`)}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  lines.forEach((line) => {
    if (line.startsWith('- ')) {
      bullets.push(line.slice(2));
      return;
    }
    flush();
    blocks.push(
      <p className="rich-text__p" key={`p-${blocks.length}`}>
        {inline(line, `p-${blocks.length}`)}
      </p>,
    );
  });
  flush();

  return <div className="rich-text">{blocks}</div>;
}
