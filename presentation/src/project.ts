import { makeProject } from "@canvas-commons/core";

import title from "./scenes/title?scene";
import problemStatement from "./scenes/problem-statement?scene";
import smallStepSemantics from "./scenes/small-step-semantics?scene";
import exampleTree from "./scenes/example-tree?scene";
import exceptionEvaluation from "./scenes/exception-evaluation?scene";
import exceptionTraversal from "./scenes/exception-traversal?scene";
import cpsEvaluation from "./scenes/cps-evaluation?scene";
import cpsTraversal from "./scenes/cps-traversal?scene";
import liveCoding from "./scenes/live-coding?scene";
import conclusion from "./scenes/conclusion?scene";
import outro from "./scenes/outro?scene";
import thumbnail from "./scenes/thumbnail?scene";

import "./global.css";

export default makeProject({
  scenes: [
    thumbnail,
    title,
    problemStatement,
    liveCoding,
    exampleTree,
    smallStepSemantics,
    exceptionEvaluation,
    exceptionTraversal,
    liveCoding,
    cpsEvaluation,
    cpsTraversal,
    conclusion,
    outro,
  ],
});
