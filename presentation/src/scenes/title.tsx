import { Layout, Rect, makeScene2D, Txt, Img } from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  Direction,
  easeOutCubic,
  slideTransition,
} from "@canvas-commons/core";

import ocamlLogo from "./../assets/ocaml-colour-logo.svg";

import { colors, fonts } from "../theme";

export default makeScene2D(function* (view) {
  const titleText = createRef<Txt>();
  const logo = createRef<Img>();
  const titleLayout = createRef<Layout>();
  const line = createRef<Rect>();
  const url = createRef<Txt>();

  view.add(
    <Layout direction={"column"} alignItems={"center"} gap={24} layout>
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
          Backtracking in
        </Txt>

        <Img ref={logo} src={ocamlLogo} height={120} opacity={0} scale={0.8} />
      </Layout>

      <Rect ref={line} width={0} height={4} fill={colors.accent} radius={2} />

      <Txt
        ref={url}
        fontFamily={fonts.mono}
        fill={colors.muted}
        fontSize={32}
        opacity={0}
        marginTop={-10}
      >
        github.com/MartyO256/ocaml-backtracking-and-continuation-passing-style-tutorial
      </Txt>
    </Layout>,
  );

  yield* slideTransition(Direction.Right, 1);

  yield* beginSlide("title");

  yield* all(
    titleText().opacity(1, 0.5, easeOutCubic),
    logo().opacity(1, 0.5, easeOutCubic),

    titleLayout().margin.left(0, 0.5, easeOutCubic),

    line().width(1100, 0.6, easeOutCubic),

    url().opacity(1, 0.4, easeOutCubic),
    url().margin.top(0, 0.4, easeOutCubic),
  );

  yield* beginSlide("title");
});
