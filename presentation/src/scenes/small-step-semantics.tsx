import { makeScene2D, Layout, Latex, Rect } from "@canvas-commons/2d";
import {
  beginSlide,
  createRef,
  Direction,
  slideTransition,
  all,
  easeOutCubic,
} from "@canvas-commons/core";

const COLORS = {
  bg: "#0f172a",
  cardBg: "#1e293b",
  cardBorder: "#334155",
  ruleBg: "#090d16",
  ruleBorder: "#1e293b",
  textPrimary: "#f8fafc",
  accentBlue: "#38bdf8",
};

export default makeScene2D(function* (view) {
  const card1 = createRef<Rect>();
  const card2 = createRef<Rect>();
  const card3 = createRef<Rect>();
  const card4 = createRef<Rect>();
  const card5 = createRef<Rect>();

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
        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[30, 50]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={letRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{\\text{\\textbf{let }} x = e_1 \\text{\\textbf{ in }} e_2 \\longrightarrow \\text{\\textbf{let }} x = e_1' \\text{\\textbf{ in }} e_2}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[30, 50]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={letRule2}
            tex={[
              "\\text{\\textbf{let }} x = v \\text{\\textbf{ in }} e_2 \\longrightarrow e_2 [v / x]",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>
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
        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[24, 45]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={appRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{e_1 \\ e_2 \\longrightarrow e_1' \\ e_2}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[24, 45]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={appRule2}
            tex={[
              "\\frac{e_2 \\longrightarrow e_2'}{v_1 \\ e_2 \\longrightarrow v_1 \\ e_2'}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[24, 45]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={appRule3}
            tex={[
              "(\\text{\\textbf{fun }} x \\rightarrow e) \\ v \\longrightarrow e [v / x]",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>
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
        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 48]}
          gap={60}
          alignItems={"center"}
          justifyContent={"center"}
          layout
        >
          <Latex
            ref={ifRule1}
            tex={[
              "\\frac{e_1 \\longrightarrow e_1'}{\\text{\\textbf{if }} e_1 \\text{\\textbf{ then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow \\text{\\textbf{if }} e_1' \\text{\\textbf{ then }} e_2 \\text{\\textbf{ else }} e_3}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Layout
          direction={"row"}
          gap={60}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Rect
            radius={16}
            fill={COLORS.ruleBg}
            stroke={COLORS.ruleBorder}
            lineWidth={2}
            padding={[28, 40]}
            alignItems={"center"}
            justifyContent={"center"}
            layout
          >
            <Latex
              ref={ifRule2}
              tex={[
                "\\text{\\textbf{if true then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow e_2",
              ]}
              fill={COLORS.textPrimary}
              fontSize={54}
            />
          </Rect>

          <Rect
            radius={16}
            fill={COLORS.ruleBg}
            stroke={COLORS.ruleBorder}
            lineWidth={2}
            padding={[28, 40]}
            layout
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Latex
              ref={ifRule3}
              tex={[
                "\\text{\\textbf{if false then }} e_2 \\text{\\textbf{ else }} e_3 \\longrightarrow e_3",
              ]}
              fill={COLORS.textPrimary}
              fontSize={54}
            />
          </Rect>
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
        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 45]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={matchRule1}
            tex={[
              "\\frac{e \\longrightarrow e'}{\\text{\\textbf{match }} e \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow \\text{\\textbf{match }} e' \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={34}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 38]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={matchRule2}
            tex={[
              "\\text{\\textbf{match }} \\text{Node} \\{ \\text{left} = v_l; \\text{value} = v; \\text{right} = v_r \\} \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow \\ e_1 [v_l / \\text{left}, v / \\text{value}, v_r / \\text{right}]",
            ]}
            fill={COLORS.textPrimary}
            fontSize={32}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 38]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={matchRule3}
            tex={[
              "\\text{\\textbf{match }} \\text{Empty} \\text{\\textbf{ with }} \\text{Node} \\{ \\text{left}; \\text{value}; \\text{right} \\} \\rightarrow e_1 \\mid \\text{Empty} \\rightarrow e_2 \\longrightarrow e_2",
            ]}
            fill={COLORS.textPrimary}
            fontSize={30}
          />
        </Rect>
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
        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 45]}
          alignItems={"center"}
          justifyContent={"center"}
          layout
        >
          <Latex
            ref={tryRule1}
            tex={[
              "\\frac{e \\longrightarrow e'}{\\text{\\textbf{try }} e \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow \\text{\\textbf{try }} e' \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h}",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 38]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={tryRule2}
            tex={[
              "\\text{\\textbf{try }} v \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow v",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>

        <Rect
          radius={16}
          fill={COLORS.ruleBg}
          stroke={COLORS.ruleBorder}
          lineWidth={2}
          padding={[28, 38]}
          layout
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Latex
            ref={tryRule3}
            tex={[
              "\\text{\\textbf{try raise }}\\text{Not\\_found} \\text{\\textbf{ with }} \\text{Not\\_found} \\rightarrow h \\longrightarrow h",
            ]}
            fill={COLORS.textPrimary}
            fontSize={54}
          />
        </Rect>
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
