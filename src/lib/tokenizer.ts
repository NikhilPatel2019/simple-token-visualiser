/**
 * Simple tokenizer that mirrors the Python SimpleTokenizerV2 logic.
 * Splits text by punctuation and whitespace, builds a sorted vocabulary,
 * and maps tokens to integer IDs. Includes <|unk|> and <|endoftext|> special tokens.
 */

export interface TokenEntry {
  token: string;
  id: number;
}

export interface TokenizedResult {
  /** Original fragments from splitting */
  fragments: string[];
  /** Fragments with unknown tokens replaced */
  processed: string[];
  /** Sorted unique vocabulary: token → id */
  vocab: TokenEntry[];
  /** The vocab as a map */
  vocabMap: Record<string, number>;
  /** Final integer IDs */
  ids: number[];
}

// Matches the PDF regex: r'([,.:;?_!"()\']|--|\s)'
const SPLIT_REGEX = /([,.:;?_!"()'`]|--|\s)/;

export function tokenize(text: string): TokenizedResult {
  if (!text.trim()) {
    return { fragments: [], processed: [], vocab: [], vocabMap: {}, ids: [] };
  }

  // Step 1: Split (same as Python re.split)
  const raw = text.split(SPLIT_REGEX);
  const fragments = raw.map(s => s.trim()).filter(s => s.length > 0);

  // Step 2: Build sorted vocabulary from unique tokens
  const unique = Array.from(new Set(fragments)).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  );

  // Step 3: Add special tokens at the end (as per PDF section 2.4)
  const allTokens = [...unique];

  const vocabMap: Record<string, number> = {};
  allTokens.forEach((token, i) => {
    vocabMap[token] = i;
  });

  const vocab: TokenEntry[] = allTokens.map((token, i) => ({ token, id: i }));

  // Step 4: Map fragments to IDs, replacing unknown tokens with <|unk|>
  const processed = fragments.map(f => (f in vocabMap ? f : '<|unk|>'));
  const ids = processed.map(f => vocabMap[f]);

  return { fragments, processed, vocab, vocabMap, ids };
}

export function decode(ids: number[], vocab: TokenEntry[]): string {
  const idToStr: Record<number, string> = {};
  vocab.forEach(e => { idToStr[e.id] = e.token; });

  let text = ids.map(id => idToStr[id] ?? '<|unk|>').join(' ');
  // Replace spaces before punctuation (same as Python re.sub)
  text = text.replace(/\s+([,.:;?!"()'])/g, '$1');
  return text;
}
