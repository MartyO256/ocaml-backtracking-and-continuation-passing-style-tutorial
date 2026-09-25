import { Layout, Rect, Txt, makeScene2D } from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  Direction,
  easeOutCubic,
  slideTransition,
  waitFor,
} from "@canvas-commons/core";

const colors = {
  panel: "#0c0e1a",
  accent: "#6c9aea",
  success: "#6c9aea",
  failure: "#ea926c",
  text: "#F3F4F6",
  muted: "#A7ADBB",
  stroke: "#6c9aea",
  background: "#0c0e1a",
};

export default makeScene2D(function* (view) {
  const titleRef = createRef<Txt>();
  const leftPanelRef = createRef<Rect>();
  const rightPanelRef = createRef<Rect>();

  const leftTitleRef = createRef<Txt>();
  const rightTitleRef = createRef<Txt>();

  const leftItems = [
    "Backtracking is implicit",
    "OCaml maintains the call stack and exception handlers",
    "A raised exception unwinds the call stack up to the handler",
    "The exception handler resumes the search",
  ];

  const rightItems = [
    "Backtracking is explicit",
    "The failure continuation stores where to go",
    "Failure is an ordinary function call",
    "The recursive call on the right subtree is explicitly passed in the failure continuation",
  ];

  const leftRefs = leftItems.map(() => createRef<Txt>());
  const rightRefs = rightItems.map(() => createRef<Txt>());

  view.add(
    <Layout
      direction={"column"}
      alignItems={"center"}
      justifyContent={"center"}
      gap={55}
      width={"100%"}
      height={"100%"}
      padding={80}
      layout
    >
      <Txt
        ref={titleRef}
        text="Two ways to implement backtracking"
        fontFamily="monospace"
        fontWeight={700}
        fontSize={58}
        fill={colors.text}
        opacity={0}
        y={-30}
      />

      <Layout direction={"row"} gap={50} width={"100%"} height={600} layout>
        <Rect
          ref={leftPanelRef}
          fill={colors.panel}
          stroke={colors.failure}
          lineWidth={2}
          radius={20}
          padding={50}
          width={800}
          height={"100%"}
          opacity={0}
          x={-40}
          layout
        >
          <Layout direction={"column"} gap={35} layout>
            <Txt
              ref={leftTitleRef}
              text="Exception Handlers"
              fontFamily="monospace"
              fontWeight={700}
              fontSize={42}
              fill={colors.failure}
              opacity={0}
            />

            <Layout direction={"column"} gap={28} layout>
              {leftItems.map((item, i) => (
                <Txt
                  ref={leftRefs[i]}
                  text={`• ${item}`}
                  fontFamily="monospace"
                  fontSize={30}
                  lineHeight={42}
                  fill={colors.text}
                  opacity={0}
                  textWrap={true}
                />
              ))}
            </Layout>
          </Layout>
        </Rect>

        <Rect
          ref={rightPanelRef}
          fill={colors.panel}
          stroke={colors.success}
          lineWidth={2}
          radius={20}
          padding={50}
          width={800}
          height={"100%"}
          opacity={0}
          x={40}
          layout
        >
          <Layout direction={"column"} gap={35} layout>
            <Txt
              ref={rightTitleRef}
              text="Continuation-Passing Style"
              fontFamily="monospace"
              fontWeight={700}
              fontSize={42}
              fill={colors.success}
              opacity={0}
            />

            <Layout direction={"column"} gap={28} layout>
              {rightItems.map((item, i) => (
                <Txt
                  ref={rightRefs[i]}
                  text={`• ${item}`}
                  fontFamily="monospace"
                  fontSize={30}
                  lineHeight={42}
                  fill={colors.text}
                  opacity={0}
                  textWrap={true}
                />
              ))}
            </Layout>
          </Layout>
        </Rect>
      </Layout>
    </Layout>,
  );

  yield* slideTransition(Direction.Right);

  yield* all(
    titleRef().opacity(1, 0.6, easeOutCubic),
    titleRef().y(0, 0.6, easeOutCubic),
  );

  yield* all(
    leftPanelRef().opacity(1, 0.5, easeOutCubic),
    rightPanelRef().opacity(1, 0.5, easeOutCubic),
    leftTitleRef().opacity(1, 0.4, easeOutCubic),
    rightTitleRef().opacity(1, 0.4, easeOutCubic),
  );

  for (let i = 0; i < leftRefs.length; i++) {
    yield* all(
      leftRefs[i]().opacity(1, 0.25, easeOutCubic),
      rightRefs[i]().opacity(1, 0.25, easeOutCubic),
    );
  }

  yield* beginSlide("conclusion");
});
