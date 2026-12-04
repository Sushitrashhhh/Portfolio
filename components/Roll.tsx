import type { CSSProperties } from 'react';

/** Text whose letters roll up one after another on hover or focus of the parent link. */
export function Roll({ text }: { text: string }) {
  const chars = Array.from(text);
  return (
    <span className="roll" style={{ '--n': chars.length } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span className="roll__w" aria-hidden="true">
        {chars.map((c, i) => (
          <span className="roll__c" key={i} style={{ '--i': i } as CSSProperties}>
            {c === ' ' ? ' ' : c}
          </span>
        ))}
      </span>
    </span>
  );
}
