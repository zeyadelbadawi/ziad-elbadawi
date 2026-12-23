const RUN = 3;

const normalise = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

export type CheckedWord = { text: string; copied: boolean };

/** Marks every word that belongs to a run of three or more words also found in the source. */
export function checkOriginality(text: string, source: string) {
  const sourceWords = source.split(/\s+/).map(normalise).filter(Boolean);
  const runs = new Set<string>();
  for (let i = 0; i + RUN <= sourceWords.length; i++) {
    runs.add(sourceWords.slice(i, i + RUN).join(' '));
  }

  const words: CheckedWord[] = text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({ text: word, copied: false }));
  // Bare punctuation is skipped, so a stray dash cannot break up a copied run.
  const real = words.filter((word) => normalise(word.text));

  for (let i = 0; i + RUN <= real.length; i++) {
    const run = real.slice(i, i + RUN);
    if (runs.has(run.map((word) => normalise(word.text)).join(' '))) {
      run.forEach((word) => (word.copied = true));
    }
  }

  const copied = real.filter((word) => word.copied).length;
  return {
    words,
    original: real.length === 0 ? null : Math.round(100 * (1 - copied / real.length)),
  };
}
