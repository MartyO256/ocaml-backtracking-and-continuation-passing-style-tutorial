import { makeProject } from "@canvas-commons/core";

import title from "./scenes/title?scene";
import problemStatement from "./scenes/problem-statement?scene";
import exampleTree from "./scenes/example-tree?scene";
import exceptionEvaluation from "./scenes/exception-evaluation?scene";
import cpsEvaluation from "./scenes/cps-evaluation?scene";

import "./global.css";

export default makeProject({
  scenes: [
    title,
    problemStatement,
    exampleTree,
    exceptionEvaluation,
    cpsEvaluation,
  ],
});
