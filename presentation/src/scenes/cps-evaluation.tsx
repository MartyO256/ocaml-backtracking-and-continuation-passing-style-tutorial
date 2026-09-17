import { StreamLanguage } from "@codemirror/language";
import { oCaml } from "@codemirror/legacy-modes/mode/mllike";
import { oneDarkHighlightStyle } from "@codemirror/theme-one-dark";
import { Code, LezerHighlighter, makeScene2D } from "@canvas-commons/2d";
import {
  beginSlide,
  createRef,
  Direction,
  slideTransition,
} from "@canvas-commons/core";

// Explicit imports for step01.ml through step53.ml
import step01 from "./../cps-evaluation/step01.ml?raw";
import step02 from "./../cps-evaluation/step02.ml?raw";
import step03 from "./../cps-evaluation/step03.ml?raw";
import step04 from "./../cps-evaluation/step04.ml?raw";
import step05 from "./../cps-evaluation/step05.ml?raw";
import step06 from "./../cps-evaluation/step06.ml?raw";
import step07 from "./../cps-evaluation/step07.ml?raw";
import step08 from "./../cps-evaluation/step08.ml?raw";
import step09 from "./../cps-evaluation/step09.ml?raw";
import step10 from "./../cps-evaluation/step10.ml?raw";
import step11 from "./../cps-evaluation/step11.ml?raw";
import step12 from "./../cps-evaluation/step12.ml?raw";
import step13 from "./../cps-evaluation/step13.ml?raw";
import step14 from "./../cps-evaluation/step14.ml?raw";
import step15 from "./../cps-evaluation/step15.ml?raw";
import step16 from "./../cps-evaluation/step16.ml?raw";
import step17 from "./../cps-evaluation/step17.ml?raw";
import step18 from "./../cps-evaluation/step18.ml?raw";
import step19 from "./../cps-evaluation/step19.ml?raw";
import step20 from "./../cps-evaluation/step20.ml?raw";
import step21 from "./../cps-evaluation/step21.ml?raw";
import step22 from "./../cps-evaluation/step22.ml?raw";
import step23 from "./../cps-evaluation/step23.ml?raw";
import step24 from "./../cps-evaluation/step24.ml?raw";
import step25 from "./../cps-evaluation/step25.ml?raw";
import step26 from "./../cps-evaluation/step26.ml?raw";
import step27 from "./../cps-evaluation/step27.ml?raw";
import step28 from "./../cps-evaluation/step28.ml?raw";
import step29 from "./../cps-evaluation/step29.ml?raw";
import step30 from "./../cps-evaluation/step30.ml?raw";
import step31 from "./../cps-evaluation/step31.ml?raw";
import step32 from "./../cps-evaluation/step32.ml?raw";
import step33 from "./../cps-evaluation/step33.ml?raw";
import step34 from "./../cps-evaluation/step34.ml?raw";
import step35 from "./../cps-evaluation/step35.ml?raw";
import step36 from "./../cps-evaluation/step36.ml?raw";
import step37 from "./../cps-evaluation/step37.ml?raw";
import step38 from "./../cps-evaluation/step38.ml?raw";
import step39 from "./../cps-evaluation/step39.ml?raw";
import step40 from "./../cps-evaluation/step40.ml?raw";
import step41 from "./../cps-evaluation/step41.ml?raw";
import step42 from "./../cps-evaluation/step42.ml?raw";
import step43 from "./../cps-evaluation/step43.ml?raw";
import step44 from "./../cps-evaluation/step44.ml?raw";
import step45 from "./../cps-evaluation/step45.ml?raw";
import step46 from "./../cps-evaluation/step46.ml?raw";
import step47 from "./../cps-evaluation/step47.ml?raw";
import step48 from "./../cps-evaluation/step48.ml?raw";
import step49 from "./../cps-evaluation/step49.ml?raw";
import step50 from "./../cps-evaluation/step50.ml?raw";
import step51 from "./../cps-evaluation/step51.ml?raw";
import step52 from "./../cps-evaluation/step52.ml?raw";
import step53 from "./../cps-evaluation/step53.ml?raw";

const OCamlHighlighter = new LezerHighlighter(
  StreamLanguage.define(oCaml).parser,
  oneDarkHighlightStyle,
);

Code.defaultHighlighter = OCamlHighlighter;

const CODE_STEPS = [
  step01,
  step02,
  step03,
  step04,
  step05,
  step06,
  step07,
  step08,
  step09,
  step10,
  step11,
  step12,
  step13,
  step14,
  step15,
  step16,
  step17,
  step18,
  step19,
  step20,
  step21,
  step22,
  step23,
  step24,
  step25,
  step26,
  step27,
  step28,
  step29,
  step30,
  step31,
  step32,
  step33,
  step34,
  step35,
  step36,
  step37,
  step38,
  step39,
  step40,
  step41,
  step42,
  step43,
  step44,
  step45,
  step46,
  step47,
  step48,
  step49,
  step50,
  step51,
  step52,
  step53,
].map((snippet) => snippet.trim() + "\u200B");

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

  // Fully unrolled step transitions
  yield* beginSlide("cps-evaluation-step-1");
  yield* code().code(CODE_STEPS[1], 1).wait(0.5);

  yield* code().code(CODE_STEPS[2], 1).wait(0.5);

  yield* code().code(CODE_STEPS[3], 1).wait(0.5);

  yield* code().code(CODE_STEPS[4], 1).wait(0.5);

  yield* code().code(CODE_STEPS[5], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-6");
  yield* code().code(CODE_STEPS[6], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-7");
  yield* code().code(CODE_STEPS[7], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-8");
  yield* code().code(CODE_STEPS[8], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-9");
  yield* code().code(CODE_STEPS[9], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-10");
  yield* code().code(CODE_STEPS[10], 1).wait(0.5);

  yield* code().code(CODE_STEPS[11], 1).wait(0.5);

  yield* code().code(CODE_STEPS[12], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-13");
  yield* code().code(CODE_STEPS[13], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-14");
  yield* code().code(CODE_STEPS[14], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-15");
  yield* code().code(CODE_STEPS[15], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-16");
  yield* code().code(CODE_STEPS[16], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-17");
  yield* code().code(CODE_STEPS[17], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-18");
  yield* code().code(CODE_STEPS[18], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-19");
  yield* code().code(CODE_STEPS[19], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-20");
  yield* code().code(CODE_STEPS[20], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-21");
  yield* code().code(CODE_STEPS[21], 1).wait(0.5);

  yield* code().code(CODE_STEPS[22], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-23");
  yield* code().code(CODE_STEPS[23], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-24");
  yield* code().code(CODE_STEPS[24], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-25");
  yield* code().code(CODE_STEPS[25], 1).wait(0.5);

  yield* code().code(CODE_STEPS[26], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-27");
  yield* code().code(CODE_STEPS[27], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-28");
  yield* code().code(CODE_STEPS[28], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-29");
  yield* code().code(CODE_STEPS[29], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-30");
  yield* code().code(CODE_STEPS[30], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-31");
  yield* code().code(CODE_STEPS[31], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-32");
  yield* code().code(CODE_STEPS[32], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-33");
  yield* code().code(CODE_STEPS[33], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-34");
  yield* code().code(CODE_STEPS[34], 1).wait(0.5);

  yield* code().code(CODE_STEPS[35], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-36");
  yield* code().code(CODE_STEPS[36], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-37");
  yield* code().code(CODE_STEPS[37], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-38");
  yield* code().code(CODE_STEPS[38], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-39");
  yield* code().code(CODE_STEPS[39], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-40");
  yield* code().code(CODE_STEPS[40], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-41");
  yield* code().code(CODE_STEPS[41], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-42");
  yield* code().code(CODE_STEPS[42], 1).wait(0.5);

  yield* code().code(CODE_STEPS[43], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-44");
  yield* code().code(CODE_STEPS[44], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-45");
  yield* code().code(CODE_STEPS[45], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-46");
  yield* code().code(CODE_STEPS[46], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-47");
  yield* code().code(CODE_STEPS[47], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-48");
  yield* code().code(CODE_STEPS[48], 1).wait(0.5);

  yield* code().code(CODE_STEPS[49], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-50");
  yield* code().code(CODE_STEPS[50], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-51");
  yield* code().code(CODE_STEPS[51], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-step-52");
  yield* code().code(CODE_STEPS[52], 1).wait(0.5);

  yield* beginSlide("cps-evaluation-end");
});
