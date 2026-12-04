'use client';

import { useEffect, useRef, useState } from 'react';

/** The "{{ first name }}" slot in the hero: click it, type your name, and the page greets you. */
export function NameSlot() {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) input.current?.focus();
  }, [editing]);

  if (editing) {
    return (
      <form
        className="slot slot-form"
        onSubmit={(e) => {
          e.preventDefault();
          setEditing(false);
        }}
      >
        <label className="sr-only" htmlFor="first-name">
          Your first name
        </label>
        <span aria-hidden="true">{'{{ '}</span>
        <input
          id="first-name"
          ref={input}
          value={name}
          onChange={(e) => setName(e.target.value.replace(/[^\p{L}\p{M} '-]/gu, '').slice(0, 14))}
          onBlur={() => setEditing(false)}
          autoComplete="given-name"
          spellCheck={false}
          size={Math.max(name.length, 1)}
        />
        <span aria-hidden="true">{' }}'}</span>
      </form>
    );
  }

  return (
    <button
      type="button"
      className="slot slot-btn"
      onClick={() => setEditing(true)}
      aria-label={name ? `Hello ${name}. Change your first name` : 'Type your first name'}
    >
      {name ? (
        <>{`{{ ${name.toLowerCase()} }}`}</>
      ) : (
        <>
          {'{{ first name'}
          <span className="slot-caret" aria-hidden="true" />
          {' }}'}
        </>
      )}
    </button>
  );
}
