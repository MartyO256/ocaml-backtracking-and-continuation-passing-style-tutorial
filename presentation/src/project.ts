import { makeProject } from "@canvas-commons/core";

import title from "./scenes/title?scene";
import problemStatement from "./scenes/problem-statement?scene";

import "./global.css";

export default makeProject({
  scenes: [title, problemStatement],
});
