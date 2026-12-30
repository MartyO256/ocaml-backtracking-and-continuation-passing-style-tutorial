import { makeScene2D, Layout, Latex, Txt } from "@canvas-commons/2d";
import {
  beginSlide,
  createRef,
  Direction,
  slideTransition,
  all,
  easeOutCubic,
} from "@canvas-commons/core";

import { colors, fonts } from "../theme";

export default makeScene2D(function* (view) {
  const card1 = createRef<Layout>();
  const card2 = createRef<Layout>();
  const card3 = createRef<Layout>();
  const card4 = createRef<Layout>();
  const card5 = createRef<Layout>();

  const letRule1 = createRef<Latex>();
  const letRule2 = createRef<Latex>();

  const appRule1 = createRef<Latex>();
  const appRule2 = createRef<Latex>();
  const appRule3 = createRef<Latex>();

  const ifRule1 = createRef<Latex>();
  const ifRule2 = createRef<Latex>();
  const ifRule3 = createRef<Latex>();

  const matchRule1 = createRef<Latex>();
  const matchRule2 = createRef<Latex>();
  const matchRule3 = createRef<Latex>();

  const tryRule1 = createRef<Latex>();
  const tryRule2 = createRef<Latex>();
  const tryRule3 = createRef<Latex>();

  view.add(
    <Layout width={1920} height={1080}>
      <Layout
        ref={card1}
        width={1700}
        height={850}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={60}
        layout
      >
        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-Let"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={letRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{\\text{\\textbf{let }} x = e_1 \\text{\\textbf{ in }} e_2 \\longrightarrow \\text{\\textbf{let }} x = e_1' \\text{\\textbf{ in }} e_2}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-LetV"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={letRule2}
            tex={[
              "\\frac{}{\\text{\\textbf{let }} x = v \\text{\\textbf{ in }} e_2 \\longrightarrow e_2 [v / x]}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>
      </Layout>

      <Layout
        ref={card2}
        width={1700}
        height={850}
        opacity={0}
        scale={0.95}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={60}
        layout
      >
        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-App1"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={appRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{e_1 \\ e_2 \\longrightarrow e_1' \\ e_2}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-App2"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={appRule2}
            tex={[
              "\\frac{e_2 \\longrightarrow e_2'}{v_1 \\ e_2 \\longrightarrow v_1 \\ e_2'}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-AppAbs"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={appRule3}
            tex={[
              "\\frac{}{(\\text{\\textbf{fun }} x \\rightarrow e) \\ v \\longrightarrow e [v / x]}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>
      </Layout>

      <Layout
        ref={card3}
        width={1700}
        height={850}
        opacity={0}
        scale={0.95}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={60}
        layout
      >
        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-If"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={ifRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{\\text{\\textbf{if }} e_1 \\text{\\textbf{ then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow \\text{\\textbf{if }} e_1' \\text{\\textbf{ then }} e_2 \\text{\\textbf{ else }} e_3}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout
          direction={"row"}
          gap={60}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Layout direction={"column"} alignItems={"center"} gap={16} layout>
            <Txt
              text="E-IfTrue"
              fontFamily={fonts.sans}
              fontSize={28}
              fill={colors.muted}
            />
            <Latex
              ref={ifRule2}
              tex={[
                "\\frac{}{\\text{\\textbf{if true then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow e_2}",
              ]}
              fill={colors.text}
              fontSize={54}
            />
          </Layout>

          <Layout direction={"column"} alignItems={"center"} gap={16} layout>
            <Txt
              text="E-IfFalse"
              fontFamily={fonts.sans}
              fontSize={28}
              fill={colors.muted}
            />
            <Latex
              ref={ifRule3}
              tex={[
                "\\frac{}{\\text{\\textbf{if false then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow e_3}",
              ]}
              fill={colors.text}
              fontSize={54}
            />
          </Layout>
        </Layout>
      </Layout>

      <Layout
        ref={card4}
        width={1700}
        height={850}
        opacity={0}
        scale={0.95}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={60}
        layout
      >
        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-Match"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={matchRule1}
            tex={[
              "\\frac{e \\longrightarrow e'}{\\text{\\textbf{match }} e \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow \\text{\\textbf{match }} e' \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2}",
            ]}
            fill={colors.text}
            fontSize={34}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-MatchNode"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={matchRule2}
            tex={[
              "\\frac{}{\\text{\\textbf{match }} \\text{Node} \\{ \\text{left} = v_l; \\text{value} = v; \\text{right} = v_r \\} \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow \\ e_1 [v_l / \\text{left}, v / \\text{value}, v_r / \\text{right}]}",
            ]}
            fill={colors.text}
            fontSize={32}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-MatchEmpty"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={matchRule3}
            tex={[
              "\\frac{}{\\text{\\textbf{match }} \\text{Empty} \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow e_2}",
            ]}
            fill={colors.text}
            fontSize={30}
          />
        </Layout>
      </Layout>

      <Layout
        ref={card5}
        width={1700}
        height={850}
        opacity={0}
        scale={0.95}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={60}
        layout
      >
        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-Try"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={tryRule1}
            tex={[
              "\\frac{e \\longrightarrow e'}{\\text{\\textbf{try }} e \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow \\text{\\textbf{try }} e' \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-TryV"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={tryRule2}
            tex={[
              "\\frac{}{\\text{\\textbf{try }} v \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow v}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>

        <Layout direction={"column"} alignItems={"center"} gap={16} layout>
          <Txt
            text="E-TryRaise"
            fontFamily={fonts.sans}
            fontSize={28}
            fill={colors.muted}
          />
          <Latex
            ref={tryRule3}
            tex={[
              "\\frac{}{\\text{\\textbf{try raise }}\\text{Not\\_found} \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow h}",
            ]}
            fill={colors.text}
            fontSize={54}
          />
        </Layout>
      </Layout>
    </Layout>,
  );

  yield* slideTransition(Direction.Right);

  yield* beginSlide("Let-In");

  yield* all(
    card1().opacity(0, 0.6, easeOutCubic),
    card1().scale(0.95, 0.6, easeOutCubic),
    card2().opacity(1, 0.6, easeOutCubic),
    card2().scale(1, 0.6, easeOutCubic),
  );

  yield* beginSlide("Function");

  yield* all(
    card2().opacity(0, 0.6, easeOutCubic),
    card2().scale(0.95, 0.6, easeOutCubic),
    card3().opacity(1, 0.6, easeOutCubic),
    card3().scale(1, 0.6, easeOutCubic),
  );

  yield* beginSlide("If-then-else");

  yield* all(
    card3().opacity(0, 0.6, easeOutCubic),
    card3().scale(0.95, 0.6, easeOutCubic),
    card4().opacity(1, 0.6, easeOutCubic),
    card4().scale(1, 0.6, easeOutCubic),
  );

  yield* beginSlide("Pattern-matching");

  yield* all(
    card4().opacity(0, 0.6, easeOutCubic),
    card4().scale(0.95, 0.6, easeOutCubic),
    card5().opacity(1, 0.6, easeOutCubic),
    card5().scale(1, 0.6, easeOutCubic),
  );

  yield* beginSlide("Try-with");
});
