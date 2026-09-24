import { makeScene2D } from "@canvas-commons/2d";
import { beginSlide, Direction, slideTransition } from "@canvas-commons/core";

export default makeScene2D(function* () {
  yield* slideTransition(Direction.Right);

  yield* beginSlide("live-coding-done");
});
