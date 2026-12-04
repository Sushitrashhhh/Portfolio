'use client';

import { useState } from 'react';
import { Roll } from './Roll';

const EMAIL = 'priyankar.majumdar1206@gmail.com';

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
    }
  }

  return (
    <button type="button" className="label copy-email" onClick={copyEmail} aria-label="Copy email address">
      <span aria-live="polite">{copied ? 'copied' : <Roll text="copy email" />}</span>
    </button>
  );
}
