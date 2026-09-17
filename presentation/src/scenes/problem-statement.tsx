import {
  Circle,
  Layout,
  Line,
  makeScene2D,
  Rect,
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

const colors = {
  panel: "#0c0e1a",
  accent: "#6c9aea",
  success: "#4CAF50",
  failure: "#F44336",
  text: "#F3F4F6",
  stroke: "#6c9aea",
  background: "#0c0e1a",
};

export default makeScene2D(function* (view) {
  const panelRef = createRef<Rect>();
  const textRef = createRef<Txt>();
  const problemHeader = createRef<Txt>();

  const treeContainer = createRef<Layout>();
  const highlightRing = createRef<Circle>();

  const nodeA = createRef<TreeNode>();
  const nodeB = createRef<TreeNode>();
  const nodeC = createRef<TreeNode>();
  const nodeD = createRef<TreeNode>();
  const nodeE = createRef<TreeNode>();

  const lineA_BRef = createRef<Line>();
  const lineA_CRef = createRef<Line>();
  const lineC_DRef = createRef<Line>();
  const lineC_ERef = createRef<Line>();

  const evalBadge = createRef<Rect>();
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
          <Circle
            ref={highlightRing}
            width={100}
            height={100}
            stroke={"#FFFFFF"}
            lineWidth={4}
            opacity={0}
            scale={0.8}
            zIndex={10}
          />

          <Rect
            ref={evalBadge}
            padding={[10, 20]}
            radius={20}
            fill={colors.background}
            stroke={colors.stroke}
            lineWidth={2}
            opacity={0}
            scale={0.5}
            zIndex={100}
            layout
          >
            <Txt
              ref={evalText}
              text="p a = false"
              fontFamily="monospace"
              fontWeight={700}
              fontSize={32}
              fill={colors.text}
            />
          </Rect>

          <Line
            ref={lineA_BRef}
            points={[() => nodeA().position(), () => nodeB().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={10}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={lineA_CRef}
            points={[() => nodeA().position(), () => nodeC().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={10}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={lineC_DRef}
            points={[() => nodeC().position(), () => nodeD().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={10}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={lineC_ERef}
            points={[() => nodeC().position(), () => nodeE().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={10}
            end={0}
            lineDash={[10, 10]}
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

      <Rect
        ref={panelRef}
        fill={colors.panel}
        padding={60}
        radius={20}
        width={750}
        height={"100%"}
        opacity={0}
        stroke={colors.stroke}
        lineWidth={2}
        layout
      >
        <Layout direction={"column"} gap={40} layout>
          <Txt
            ref={problemHeader}
            text="Problem Statement"
            fontFamily="monospace"
            fontWeight={700}
            fontSize={40}
            fill={colors.accent}
            opacity={0}
            y={10}
            marginBottom={20}
          />
          <Txt
            ref={textRef}
            text={
              "Implement pre-order depth-first search for a binary tree using recursion. Given a predicate and the root of a binary tree, return the first element that satisfies the predicate."
            }
            fill={colors.text}
            fontSize={52}
            lineHeight={70}
            opacity={0}
            y={15}
            textWrap={true}
          />
        </Layout>
      </Rect>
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

    highlightRing().stroke("#FFFFFF");
    highlightRing().position(pos);

    yield* all(
      node.scale(1.15, 0.2, easeOutCubic),
      highlightRing().scale(1.4, 0.3, easeOutCubic),
      highlightRing().opacity(1, 0.2, easeOutCubic),
    );

    evalBadge().position({ x: pos.x, y: pos.y - 125 });
    evalBadge().stroke(colors.stroke);
    evalText().text(`p ${label} = ${satisfies ? "true" : "false"}`);

    yield* all(
      evalBadge().opacity(1, 0.2, easeOutCubic),
      evalBadge().scale(1, 0.25, easeOutBack),
    );

    yield* waitFor(0.15);

    if (!satisfies) {
      yield* sequence(
        0.04,
        all(
          node.x(pos.x - 4, 0.04, easeInOutSine),
          highlightRing().stroke(colors.failure, 0.2, easeOutCubic),
          evalBadge().stroke(colors.failure, 0.2, easeOutCubic),
        ),
        node.x(pos.x + 4, 0.04, easeInOutSine),
        node.x(pos.x - 2, 0.04, easeInOutSine),
        node.x(pos.x, 0.04, easeInOutSine),
      );

      yield* waitFor(0.2);

      yield* all(
        node.scale(1.0, 0.2, easeOutCubic),
        highlightRing().scale(0.8, 0.25, easeOutCubic),
        highlightRing().opacity(0, 0.2, easeOutCubic),
        evalBadge().opacity(0, 0.2, easeOutCubic),
        evalBadge().scale(0.5, 0.2, easeOutCubic),
      );
    } else {
      yield* all(
        node.scale(1.25, 0.3, easeOutBack),
        highlightRing().stroke(colors.success, 0.2, easeOutCubic),
        evalBadge().stroke(colors.success, 0.2, easeOutCubic),
        highlightRing().scale(1.6, 0.3, easeOutBack),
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
