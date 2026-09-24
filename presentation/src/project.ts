import { makeProject } from "@canvas-commons/core";

import title from "./scenes/title?scene";
import problemStatement from "./scenes/problem-statement?scene";
import exampleTree from "./scenes/example-tree?scene";
import exceptionEvaluation from "./scenes/exception-evaluation?scene";
import exceptionTraversal from "./scenes/exception-traversal?scene";
import cpsEvaluation from "./scenes/cps-evaluation?scene";
import liveCoding from "./scenes/live-coding?scene";
import outro from "./scenes/outro?scene";

import "./global.css";

export default makeProject({
  scenes: [
    title,
    problemStatement,
    liveCoding,
    exampleTree,
    exceptionEvaluation,
    exceptionTraversal,
    liveCoding,
    cpsEvaluation,
    outro,
  ],
});
