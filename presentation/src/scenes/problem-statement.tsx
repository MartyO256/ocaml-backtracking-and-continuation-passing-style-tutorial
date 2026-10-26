import {
  Layout,
  Line,
  makeScene2D,
  Txt,
} from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  easeOutBack,
  easeOutCubic,
  easeInOutSine,
  sequence,
  waitFor,
  slideTransition,
  Direction,
} from "@canvas-commons/core";
import { TreeNode } from "../components/tree-node";
import { colors, fonts } from "../theme";

export default makeScene2D(function* (view) {
  const panelRef = createRef<Layout>();
  const textRef = createRef<Txt>();
  const problemHeader = createRef<Txt>();

  const treeContainer = createRef<Layout>();

  const nodeA = createRef<TreeNode>();
  const nodeB = createRef<TreeNode>();
  const nodeC = createRef<TreeNode>();
  const nodeD = createRef<TreeNode>();
  const nodeE = createRef<TreeNode>();

  const lineA_BRef = createRef<Line>();
  const lineA_CRef = createRef<Line>();
  const lineC_DRef = createRef<Line>();
  const lineC_ERef = createRef<Line>();

  const evalText = createRef<Txt>();

  view.add(
    <Layout
      direction={"row"}
      alignItems={"center"}
      justifyContent={"space-between"}
      padding={100}
      width={"100%"}
      height={"100%"}
      layout
    >
      <Layout
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        width={800}
        height={"100%"}
        padding={60}
        layout
      >
        <Layout x={-100} ref={treeContainer} layout={false}>
          <Txt
            ref={evalText}
            text="p a = false"
            fontFamily={fonts.mono}
            fontSize={32}
            fill={colors.text}
            opacity={0}
            zIndex={100}
          />

          <Line
            ref={lineA_BRef}
            points={[() => nodeA().position(), () => nodeB().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <Line
            ref={lineA_CRef}
            points={[() => nodeA().position(), () => nodeC().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <Line
            ref={lineC_DRef}
            points={[() => nodeC().position(), () => nodeD().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <Line
            ref={lineC_ERef}
            points={[() => nodeC().position(), () => nodeE().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <TreeNode
            ref={nodeA}
            value={"a"}
            x={0}
            y={-200}
            opacity={0}
            scale={0.7}
          />

          <TreeNode
            ref={nodeB}
            value={"b"}
            x={-200}
            y={0}
            opacity={0}
            scale={0.7}
          />
          <TreeNode
            ref={nodeC}
            value={"c"}
            x={200}
            y={0}
            opacity={0}
            scale={0.7}
          />

          <TreeNode
            ref={nodeD}
            value={"d"}
            x={0}
            y={200}
            opacity={0}
            scale={0.7}
          />
          <TreeNode
            ref={nodeE}
            value={"e"}
            x={400}
            y={200}
            opacity={0}
            scale={0.7}
          />
        </Layout>
      </Layout>

      <Layout
        ref={panelRef}
        padding={60}
        width={750}
        height={"100%"}
        alignItems={"center"}
        opacity={0}
        layout
      >
        <Layout direction={"column"} gap={40} layout>
          <Txt
            ref={problemHeader}
            text="Problem Statement"
            fontFamily={fonts.sans}
            fontWeight={500}
            fontSize={36}
            fill={colors.muted}
            opacity={0}
            y={10}
            marginBottom={20}
          />
          <Txt
            ref={textRef}
            text={
              "Implement depth-first search for a binary tree using recursion. Given a predicate and the root of a binary tree, return the first element that satisfies the predicate."
            }
            fill={colors.text}
            fontFamily={fonts.sans}
            fontSize={52}
            lineHeight={70}
            opacity={0}
            y={15}
            textWrap={true}
          />
        </Layout>
      </Layout>
    </Layout>,
  );

  yield* slideTransition(Direction.Right);

  yield* all(
    panelRef().opacity(1, 0.6, easeOutCubic),
    problemHeader().opacity(1, 0.5, easeOutCubic),
    problemHeader().y(0, 0.5, easeOutCubic),
    textRef().opacity(1, 0.7, easeOutCubic),
    textRef().y(0, 0.7, easeOutCubic),
  );

  const popNode = (node: TreeNode) =>
    all(node.opacity(1, 0.35, easeOutCubic), node.scale(1, 0.45, easeOutBack));

  yield* popNode(nodeA());
  yield* waitFor(0.1);

  yield* all(
    lineA_BRef().end(1, 0.4, easeOutCubic),
    lineA_CRef().end(1, 0.4, easeOutCubic),
  );

  yield* sequence(0.08, popNode(nodeB()), popNode(nodeC()));
  yield* waitFor(0.1);

  yield* all(
    lineC_DRef().end(1, 0.4, easeOutCubic),
    lineC_ERef().end(1, 0.4, easeOutCubic),
  );

  yield* sequence(0.08, popNode(nodeD()), popNode(nodeE()));
  yield* waitFor(0.1);

  function* evaluateNode(node: TreeNode, label: string, satisfies: boolean) {
    const pos = node.position();
    const result = satisfies ? colors.success : colors.failure;

    // To the right of the node, where no edge of this tree runs. Monospace
    // glyphs are 0.6em wide, so the label's centre follows from its length.
    const evalLabel = `p ${label} = ${satisfies ? "true" : "false"}`;
    evalText().text(evalLabel);
    evalText().position({
      x: pos.x + 85 + (evalLabel.length * 32 * 0.6) / 2,
      y: pos.y,
    });
    evalText().fill(colors.text);

    yield* all(
      node.scale(1.15, 0.2, easeOutCubic),
      node.circle().stroke(colors.accent, 0.2, easeOutCubic),
      evalText().opacity(1, 0.2, easeOutCubic),
    );

    yield* waitFor(0.15);

    if (!satisfies) {
      yield* sequence(
        0.04,
        all(
          node.x(pos.x - 4, 0.04, easeInOutSine),
          node.circle().stroke(result, 0.2, easeOutCubic),
          evalText().fill(result, 0.2, easeOutCubic),
        ),
        node.x(pos.x + 4, 0.04, easeInOutSine),
        node.x(pos.x - 2, 0.04, easeInOutSine),
        node.x(pos.x, 0.04, easeInOutSine),
      );

      yield* waitFor(1);

      yield* all(
        node.scale(1.0, 0.2, easeOutCubic),
        node.circle().stroke(colors.line, 0.25, easeOutCubic),
        evalText().opacity(0, 0.2, easeOutCubic),
      );
    } else {
      yield* all(
        node.scale(1.25, 0.3, easeOutBack),
        node.circle().stroke(result, 0.2, easeOutCubic),
        node.circle().fill(result, 0.2, easeOutCubic),
        node.text().fill(colors.background, 0.2, easeOutCubic),
        evalText().fill(result, 0.2, easeOutCubic),
      );
    }
  }

  yield* evaluateNode(nodeA(), "a", false);
  yield* waitFor(0.15);

  yield* evaluateNode(nodeB(), "b", false);
  yield* waitFor(0.15);

  yield* evaluateNode(nodeC(), "c", true);

  yield* beginSlide("problem-statement");
});
