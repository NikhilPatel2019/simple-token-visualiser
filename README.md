# Simple Token Visualizer

A small interactive demo that shows how text gets broken down into tokens, how tokens get mapped to integer IDs, and how the original text can be reconstructed. It uses a simple tokenizer inspired by the `SimpleTokenizerV2` logic that many LLM research papers and tutorials reference.

---

## Tokenization Explained (with diagram)

![Tokenization diagram](tokeniser1.PNG)

This project’s tokenizer works in a deterministic, easy-to-follow way. The core implementation lives in `src/lib/tokenizer.ts`, and it follows these steps:

### 1) Split input into fragments

The tokenizer uses a regular expression to split on punctuation and whitespace (same behavior as the Python version referenced in the code comments):

- Punctuation like `, . : ; ? ! " ( ) '`
- Double-dash `--`
- Whitespace (` `, `\n`, `\t`)

Example:

- Input: `Hello, world!`
- Fragments: [`Hello`, `,`, `world`, `!`]

### 2) Clean fragments

After splitting, the tokenizer trims whitespace and removes empty fragments, giving you a clean token list.

### 3) Build the vocabulary (sorted unique tokens)

A vocabulary is built from the unique fragment set and then sorted alphabetically (case-insensitive). This creates a stable mapping from token → ID.

Example vocabulary (sorted):

- `!` → 0
- `,` → 1
- `Hello` → 2
- `world` → 3

### 4) Convert tokens to IDs

Each token in the input sequence is mapped to its corresponding ID via the vocabulary map.

Example mapping:

- `Hello` → 2
- `,` → 1
- `world` → 3
- `!` → 0

If the tokenizer encounters a token that is **not in the vocabulary**, it replaces it with `<|unk|>` and maps it to the same ID (since `<|unk|>` is included as part of the “known” set when building the vocab).

### 5) Decode IDs back to text

Decoding takes the ID sequence and reverses the mapping, then applies a simple cleanup step to remove extra spaces before punctuation.

Example:

- IDs: `[2, 1, 3, 0]` → `Hello , world !` → `Hello, world!`

---

## Where to Inspect the Code

- **Tokenizer logic:** `src/lib/tokenizer.ts`
- **Live UI / visualization:** `src/pages/Index.tsx`
- **Token badges:** `src/components/TokenBadge.tsx`
- **Vocabulary table:** `src/components/VocabLedger.tsx`
- **Token ID sequence:** `src/components/OutputArray.tsx`

---

## Quick Start (Optional)

If you want to run it locally for experimentation:

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

---

## Notes

- This is intentionally **not** a production-grade tokenizer; it’s designed for learning and visualization.
- The regex-based split is limited (e.g., it doesn’t implement byte-pair encoding or subword tokenization used in large LLMs).
- The current tokenizer is deterministic and uses a simple alphabetical sort for the vocabulary.
