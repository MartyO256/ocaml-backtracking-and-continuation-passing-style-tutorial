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

import step01 from "./../exception-evaluation/step01.ml?raw";
import step02 from "./../exception-evaluation/step02.ml?raw";
import step03 from "./../exception-evaluation/step03.ml?raw";
import step04 from "./../exception-evaluation/step04.ml?raw";
import step05 from "./../exception-evaluation/step05.ml?raw";
import step06 from "./../exception-evaluation/step06.ml?raw";
import step07 from "./../exception-evaluation/step07.ml?raw";
import step08 from "./../exception-evaluation/step08.ml?raw";
import step09 from "./../exception-evaluation/step09.ml?raw";
import step10 from "./../exception-evaluation/step10.ml?raw";
import step11 from "./../exception-evaluation/step11.ml?raw";
import step12 from "./../exception-evaluation/step12.ml?raw";
import step13 from "./../exception-evaluation/step13.ml?raw";
import step14 from "./../exception-evaluation/step14.ml?raw";
import step15 from "./../exception-evaluation/step15.ml?raw";
import step16 from "./../exception-evaluation/step16.ml?raw";
import step17 from "./../exception-evaluation/step17.ml?raw";
import step18 from "./../exception-evaluation/step18.ml?raw";
import step19 from "./../exception-evaluation/step19.ml?raw";
import step20 from "./../exception-evaluation/step20.ml?raw";
import step21 from "./../exception-evaluation/step21.ml?raw";
import step22 from "./../exception-evaluation/step22.ml?raw";
import step23 from "./../exception-evaluation/step23.ml?raw";
import step24 from "./../exception-evaluation/step24.ml?raw";
import step25 from "./../exception-evaluation/step25.ml?raw";
import step26 from "./../exception-evaluation/step26.ml?raw";
import step27 from "./../exception-evaluation/step27.ml?raw";
import step28 from "./../exception-evaluation/step28.ml?raw";
import step29 from "./../exception-evaluation/step29.ml?raw";
import step30 from "./../exception-evaluation/step30.ml?raw";
import step31 from "./../exception-evaluation/step31.ml?raw";
import step32 from "./../exception-evaluation/step32.ml?raw";
import step33 from "./../exception-evaluation/step33.ml?raw";
import step34 from "./../exception-evaluation/step34.ml?raw";
import step35 from "./../exception-evaluation/step35.ml?raw";
import step36 from "./../exception-evaluation/step36.ml?raw";
import step37 from "./../exception-evaluation/step37.ml?raw";
import step38 from "./../exception-evaluation/step38.ml?raw";
import step39 from "./../exception-evaluation/step39.ml?raw";
import step40 from "./../exception-evaluation/step40.ml?raw";
import step41 from "./../exception-evaluation/step41.ml?raw";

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

  yield* beginSlide("exception-evaluation-step-1");
  yield* code().code(CODE_STEPS[1], 1).wait(0.5);

  yield* code().code(CODE_STEPS[2], 1).wait(0.5);

  yield* code().code(CODE_STEPS[3], 1).wait(0.5);

  yield* code().code(CODE_STEPS[4], 1).wait(0.5);

  yield* code().code(CODE_STEPS[5], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-6");
  yield* code().code(CODE_STEPS[6], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-7");
  yield* code().code(CODE_STEPS[7], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-8");
  yield* code().code(CODE_STEPS[8], 1).wait(0.5);

  yield* code().code(CODE_STEPS[9], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-10");
  yield* code().code(CODE_STEPS[10], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-11");
  yield* code().code(CODE_STEPS[11], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-12");
  yield* code().code(CODE_STEPS[12], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-13");
  yield* code().code(CODE_STEPS[13], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-14");
  yield* code().code(CODE_STEPS[14], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-15");
  yield* code().code(CODE_STEPS[15], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-16");
  yield* code().code(CODE_STEPS[16], 1).wait(0.5);

  yield* code().code(CODE_STEPS[17], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-18");
  yield* code().code(CODE_STEPS[18], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-19");
  yield* code().code(CODE_STEPS[19], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-20");
  yield* code().code(CODE_STEPS[20], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-21");
  yield* code().code(CODE_STEPS[21], 1).wait(0.5);

  yield* code().code(CODE_STEPS[22], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-23");
  yield* code().code(CODE_STEPS[23], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-24");
  yield* code().code(CODE_STEPS[24], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-25");
  yield* code().code(CODE_STEPS[25], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-26");
  yield* code().code(CODE_STEPS[26], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-27");
  yield* code().code(CODE_STEPS[27], 1).wait(0.5);

  yield* code().code(CODE_STEPS[28], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-29");
  yield* code().code(CODE_STEPS[29], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-30");
  yield* code().code(CODE_STEPS[30], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-31");
  yield* code().code(CODE_STEPS[31], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-32");
  yield* code().code(CODE_STEPS[32], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-33");
  yield* code().code(CODE_STEPS[33], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-34");
  yield* code().code(CODE_STEPS[34], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-35");
  yield* code().code(CODE_STEPS[35], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-36");
  yield* code().code(CODE_STEPS[36], 1).wait(0.5);

  yield* code().code(CODE_STEPS[37], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-38");
  yield* code().code(CODE_STEPS[38], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-39");
  yield* code().code(CODE_STEPS[39], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-step-40");
  yield* code().code(CODE_STEPS[40], 1).wait(0.5);

  yield* beginSlide("exception-evaluation-end");
});
