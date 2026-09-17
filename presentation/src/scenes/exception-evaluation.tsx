import { StreamLanguage } from "@codemirror/language";
import { oCaml } from "@codemirror/legacy-modes/mode/mllike";
import { oneDarkHighlightStyle } from "@codemirror/theme-one-dark";
import { Code, LezerHighlighter, makeScene2D } from "@canvas-commons/2d";
import {
  beginSlide,
  createRef,
  Direction,
  Reference,
  slideTransition,
  ThreadGenerator,
} from "@canvas-commons/core";

const OCamlHighlighter = new LezerHighlighter(
  StreamLanguage.define(oCaml).parser,
  oneDarkHighlightStyle,
);

Code.defaultHighlighter = OCamlHighlighter;

const rawSnippets = import.meta.glob("./../exception-evaluation/step*.ml", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const CODE_STEPS = Object.keys(rawSnippets)
  .sort()
  .map((key) => rawSnippets[key].trim() + "\u200B");

export function* animateCodeSlides(
  codeRef: Reference<Code>,
  steps: string[],
  slideName: string,
  duration = 1,
): ThreadGenerator {
  for (let i = 1; i < steps.length; i++) {
    yield* beginSlide(`${slideName}-${i}`);

    yield* codeRef().code(steps[i], duration).wait(0.5);
  }
}

export default makeScene2D(function* (view) {
  const code = createRef<Code>();

  view.add(
    <Code
      width={1920}
      fontSize={40}
      ref={code}
      highlighter={OCamlHighlighter}
      code={CODE_STEPS[0]}
    />,
  );

  yield* slideTransition(Direction.Right);

  yield* animateCodeSlides(code, CODE_STEPS, "exception-evaluation-step");

  yield* beginSlide("exception-evaluation-end");
});
