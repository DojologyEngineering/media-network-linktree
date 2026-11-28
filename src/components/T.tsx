import { copy, type CopyKey } from "@/lib/i18n";

/**
 * Renders a string in both languages; CSS shows only the one matching
 * `data-lang` on <html>. Switching language is then instant, needs no client
 * state, and a returning Khmer reader never sees an English flash (the inline
 * script in layout.tsx sets `data-lang` before first paint).
 */
export function T({ k }: { k: CopyKey }) {
  return (
    <>
      <span className="i18n-en" lang="en">
        {copy[k].en}
      </span>
      <span className="i18n-km" lang="km">
        {copy[k].km}
      </span>
    </>
  );
}
