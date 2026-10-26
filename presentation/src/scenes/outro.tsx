import { Layout, Rect, makeScene2D, Txt, Img } from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  delay,
  Direction,
  easeOutCubic,
  slideTransition,
} from "@canvas-commons/core";

import { colors, fonts } from "../theme";

export default makeScene2D(function* (view) {
  const container = createRef<Layout>();
  const titleText = createRef<Txt>();
  const titleLayout = createRef<Layout>();
  const line = createRef<Rect>();
  const subtitle = createRef<Txt>();
  const url = createRef<Txt>();

  view.add(
    <Layout
      ref={container}
      direction={"column"}
      alignItems={"center"}
      gap={24}
      layout
    >
      <Layout
        direction={"row"}
        alignItems={"center"}
        ref={titleLayout}
        marginLeft={-20}
        layout
      >
        <Txt
          ref={titleText}
          fontWeight={700}
          fill={colors.text}
          fontSize={96}
          opacity={0}
        >
          Thanks for watching!
        </Txt>
      </Layout>

      <Rect ref={line} width={0} height={4} fill={colors.accent} radius={2} />

      <Txt
        ref={subtitle}
        fontWeight={500}
        fill={colors.text}
        fontSize={36}
        opacity={0}
        marginTop={-10}
      >
        Implementation and presentation available in repository:
      </Txt>

      <Txt
        ref={url}
        fontFamily={fonts.mono}
        fill={colors.muted}
        fontSize={28}
        opacity={0}
        marginTop={-10}
      >
        github.com/MartyO256/ocaml-backtracking-and-continuation-passing-style-tutorial
      </Txt>
    </Layout>,
  );

  yield* slideTransition(Direction.Right);

  yield* all(
    titleText().opacity(1, 0.5, easeOutCubic),
    titleLayout().margin.left(0, 0.5, easeOutCubic),

    line().width(1200, 0.6, easeOutCubic),

    delay(
      0.2,
      all(
        subtitle().opacity(1, 0.4, easeOutCubic),
        subtitle().margin.top(0, 0.4, easeOutCubic),
      ),
    ),

    delay(
      0.35,
      all(
        url().opacity(1, 0.4, easeOutCubic),
        url().margin.top(0, 0.4, easeOutCubic),
      ),
    ),
  );

  yield* beginSlide("outro");

  yield* all(
    container().opacity(0, 0.4, easeOutCubic),
    container().scale(0.96, 0.4, easeOutCubic),
  );

  yield* beginSlide("outro");
});
