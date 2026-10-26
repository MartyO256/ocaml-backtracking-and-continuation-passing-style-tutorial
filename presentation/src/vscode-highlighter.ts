// Syntax highlighting that matches VS Code.
//
// Colours come from Shiki running the OCaml Platform extension's TextMate
// grammar (src/assets/ocaml.tmLanguage.json) with the Dark+ theme, which is
// what the "Dark Modern" VS Code theme uses for code. The OCaml Platform's
// semantic highlighting (from the language server) is not reproduced.
//
// Colours and animation tokens are kept independent: `tokenize` uses a small
// OCaml lexer of its own, so the code morph between steps does not depend on
// how the grammar happens to split or colour things.

import type { CodeHighlighter, HighlightResult } from "@canvas-commons/2d";
import { DependencyContext } from "@canvas-commons/core";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import { bundledThemes } from "shiki/themes";

import grammarSource from "./assets/ocaml.tmLanguage.json?raw";

const THEME = "dark-plus";
const LANG = "ocaml";

interface ColouredSpan {
  start: number;
  end: number;
  color: string;
}

interface VSCodeCache {
  // Colour of every character, by index into the code.
  spans: ColouredSpan[];
  spanAt: Int32Array;
}

let highlighter: HighlighterCore | null = null;
let loading: Promise<HighlighterCore> | null = null;

function load(): Promise<HighlighterCore> {
  loading ??= createHighlighterCore({
    themes: [bundledThemes[THEME]()],
    langs: [{ ...JSON.parse(grammarSource), name: LANG }],
    engine: createOnigurumaEngine(import("shiki/wasm")),
  }).then((loaded) => (highlighter = loaded));
  return loading;
}

export class VSCodeHighlighter implements CodeHighlighter<VSCodeCache | null> {
  public initialize(): boolean {
    if (highlighter) {
      return true;
    }
    DependencyContext.collectPromise(load());
    return false;
  }

  public prepare(code: string): VSCodeCache | null {
    if (!highlighter) {
      return null;
    }

    const lines = highlighter.codeToTokensBase(code, {
      lang: LANG,
      theme: THEME,
    });

    const spans: ColouredSpan[] = [];
    const spanAt = new Int32Array(code.length).fill(-1);
    let offset = 0;
    for (const line of lines) {
      for (const token of line) {
        const start = offset;
        const end = start + token.content.length;
        if (token.color) {
          spanAt.fill(spans.length, start, end);
          spans.push({ start, end, color: token.color });
        }
        offset = end;
      }
      // Shiki splits on line breaks and leaves them out of the tokens.
      offset += 1;
    }

    return { spans, spanAt };
  }

  public highlight(index: number, cache: VSCodeCache | null): HighlightResult {
    const span = cache ? cache.spans[cache.spanAt[index]] : undefined;
    if (!span) {
      return { color: null, skipAhead: 0 };
    }
    return { color: span.color, skipAhead: span.end - index };
  }

  public tokenize(code: string): string[] {
    return tokenizeOCaml(code);
  }
}

// Tokens the code morph diffs between steps. Every character belongs to
// exactly one token, so joining the tokens gives back the code unchanged.
//
// Brackets are always single tokens, so that one bracket can stay in place
// while its neighbour changes, and runs of whitespace are kept whole.
const TOKEN = new RegExp(
  [
    String.raw`\s+`, // whitespace
    String.raw`\(\*[\s\S]*?\*\)`, // comment
    String.raw`"(?:[^"\\]|\\[\s\S])*"`, // string
    String.raw`'(?:[^'\\]|\\.[^']*)'`, // character
    String.raw`[A-Za-z_][A-Za-z0-9_']*`, // identifier, keyword, constructor
    String.raw`\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?`, // number
    String.raw`[()[\]{};,]`, // bracket or separator
    String.raw`[-+*/=<>@^|&~!?%.:$#]+`, // operator
    String.raw`[\s\S]`, // anything else, one character at a time
  ].join("|"),
  "gy",
);

export function tokenizeOCaml(code: string): string[] {
  const tokens: string[] = [];
  TOKEN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while (TOKEN.lastIndex < code.length && (match = TOKEN.exec(code))) {
    tokens.push(match[0]);
  }
  return tokens;
}

export const ocamlHighlighter = new VSCodeHighlighter();
