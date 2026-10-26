import { Layout, Line, Txt, makeScene2D } from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  Direction,
  easeOutCubic,
  slideTransition,
  waitFor,
} from "@canvas-commons/core";

import { colors, fonts } from "../theme";
export default makeScene2D(function* (view) {
  const titleRef = createRef<Txt>();
  const leftPanelRef = createRef<Layout>();
  const rightPanelRef = createRef<Layout>();
  const dividerRef = createRef<Line>();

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

  const leftRefs = leftItems.map(() => createRef<Layout>());
  const rightRefs = rightItems.map(() => createRef<Layout>());

  // A bullet point with a hanging indent: wrapped lines line up with the
  // first line of text, not with the bullet.
  const bullet = (ref: ReturnType<typeof createRef<Layout>>, item: string) => (
    <Layout ref={ref} direction={"row"} width={"100%"} opacity={0} layout>
      <Txt
        text="•"
        width={32}
        fontFamily={fonts.sans}
        fontSize={32}
        lineHeight={42}
        fill={colors.muted}
      />
      <Txt
        text={item}
        grow={1}
        basis={0}
        fontFamily={fonts.sans}
        fontSize={32}
        lineHeight={42}
        fill={colors.muted}
        textWrap={true}
      />
    </Layout>
  );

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
        fontFamily={fonts.sans}
        fontWeight={700}
        fontSize={58}
        fill={colors.text}
        opacity={0}
        y={-30}
      />

      <Layout direction={"row"} gap={50} width={"100%"} height={600} layout>
        <Layout
          ref={leftPanelRef}
          padding={50}
          width={800}
          height={"100%"}
          opacity={0}
          x={-40}
          layout
        >
          <Layout direction={"column"} gap={35} width={"100%"} layout>
            <Txt
              ref={leftTitleRef}
              text="Exception Handlers"
              fontFamily={fonts.sans}
              fontWeight={700}
              fontSize={42}
              fill={colors.text}
              opacity={0}
            />

            <Layout direction={"column"} gap={28} width={"100%"} layout>
              {leftItems.map((item, i) => bullet(leftRefs[i], item))}
            </Layout>
          </Layout>
        </Layout>

        <Line
          ref={dividerRef}
          points={[
            [0, 0],
            [0, 600],
          ]}
          stroke={colors.line}
          lineWidth={2}
          opacity={0}
        />

        <Layout
          ref={rightPanelRef}
          padding={50}
          width={800}
          height={"100%"}
          opacity={0}
          x={40}
          layout
        >
          <Layout direction={"column"} gap={35} width={"100%"} layout>
            <Txt
              ref={rightTitleRef}
              text="Continuation-Passing Style"
              fontFamily={fonts.sans}
              fontWeight={700}
              fontSize={42}
              fill={colors.text}
              opacity={0}
            />

            <Layout direction={"column"} gap={28} width={"100%"} layout>
              {rightItems.map((item, i) => bullet(rightRefs[i], item))}
            </Layout>
          </Layout>
        </Layout>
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
    dividerRef().opacity(1, 0.5, easeOutCubic),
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
