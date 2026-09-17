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
  sequence,
  waitFor,
} from "@canvas-commons/core";
import { TreeNode } from "../components/tree-node";

const colors = {
  panel: "#0c0e1a80",
  accent: "#6c9aea",
  highlight: "#FF9800",
  text: "#F3F4F6",
  mutedText: "#F3F4F6",
  stroke: "#305698",
};

export default makeScene2D(function* (view) {
  const panelRef = createRef<Rect>();
  const textRef = createRef<Txt>();
  const problemHeader = createRef<Txt>();
  const treeHeaderRef = createRef<Txt>();

  const treeContainer = createRef<Layout>();
  const highlightRing = createRef<Circle>();
  const node10 = createRef<TreeNode>();
  const node20 = createRef<TreeNode>();
  const node30 = createRef<TreeNode>();
  const node40 = createRef<TreeNode>();
  const node50 = createRef<TreeNode>();
  const line10_20Ref = createRef<Line>();
  const line10_30Ref = createRef<Line>();
  const line30_40Ref = createRef<Line>();
  const line30_50Ref = createRef<Line>();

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
        width={800}
        height={"100%"}
        padding={60}
        gap={100}
        layout
      >
        <Txt
          ref={treeHeaderRef}
          text="Working Example"
          fontFamily="monospace"
          fill={colors.mutedText}
          fontSize={40}
          textAlign={"center"}
          opacity={0}
          y={10}
        />

        <Layout x={-100} ref={treeContainer} layout={false}>
          {/* Animated Orange Outline Ring */}
          <Circle
            ref={highlightRing}
            width={100}
            height={100}
            stroke={colors.highlight}
            lineWidth={8}
            opacity={0}
            scale={0.8}
            zIndex={10}
          />

          <Line
            ref={line10_20Ref}
            points={[() => node10().position(), () => node20().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={4}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={line10_30Ref}
            points={[() => node10().position(), () => node30().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={4}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={line30_40Ref}
            points={[() => node30().position(), () => node40().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={4}
            end={0}
            lineDash={[10, 10]}
          />

          <Line
            ref={line30_50Ref}
            points={[() => node30().position(), () => node50().position()]}
            stroke={"#7DC4E44D"}
            lineWidth={4}
            end={0}
            lineDash={[10, 10]}
          />

          {/* Level 1: Root */}
          <TreeNode
            ref={node10}
            value={"10"}
            x={0}
            y={-200}
            opacity={0}
            scale={0.7}
          />

          {/* Level 2 */}
          <TreeNode
            ref={node20}
            value={"20"}
            x={-200}
            y={0}
            opacity={0}
            scale={0.7}
          />
          <TreeNode
            ref={node30}
            value={"30"}
            x={200}
            y={0}
            opacity={0}
            scale={0.7}
          />

          {/* Level 3 Leaves and Nodes */}
          <TreeNode
            ref={node40}
            value={"40"}
            x={0}
            y={200}
            opacity={0}
            scale={0.7}
          />
          <TreeNode
            ref={node50}
            value={"50"}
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

  // Initial Entrance: Fades and slides in headers alongside side panel
  yield* all(
    panelRef().opacity(1, 0.6, easeOutCubic),
    problemHeader().opacity(1, 0.5, easeOutCubic),
    problemHeader().y(0, 0.5, easeOutCubic),
    textRef().opacity(1, 0.7, easeOutCubic),
    textRef().y(0, 0.7, easeOutCubic),
  );

  yield* beginSlide("tree_reveal");

  yield* all(
    treeHeaderRef().opacity(1, 0.6, easeOutCubic),
    treeHeaderRef().y(0, 0.6, easeOutCubic),
  );

  // Helper for subtle node pop-in animation
  const popNode = (node: TreeNode) =>
    all(node.opacity(1, 0.35, easeOutCubic), node.scale(1, 0.45, easeOutBack));

  // Level 1 Reveal: Root Node 10
  yield* popNode(node10());
  yield* waitFor(0.1);

  // Edges expand to Level 2
  yield* all(
    line10_20Ref().end(1, 0.4, easeOutCubic),
    line10_30Ref().end(1, 0.4, easeOutCubic),
  );

  // Level 2 Reveal: Nodes 20 & 30
  yield* sequence(0.08, popNode(node20()), popNode(node30()));
  yield* waitFor(0.1);

  // Edges expand to Level 3
  yield* all(
    line30_40Ref().end(1, 0.4, easeOutCubic),
    line30_50Ref().end(1, 0.4, easeOutCubic),
  );

  // Level 3 Reveal: Nodes 40 & 50
  yield* sequence(0.08, popNode(node40()), popNode(node50()));
  yield* waitFor(0.1);

  // Pre-Order Highlight Traversal (Root -> Left -> Right): 10 -> 20 -> 30 -> 40 -> 50
  yield* beginSlide("preorder_traversal");

  // Helper function to animate node highlight with growing/shrinking orange outline
  function* highlightNode(node: TreeNode) {
    // Snap ring position to target node
    highlightRing().position(node.position());

    // Expand and fade-in the orange outline while slightly scaling node
    yield* all(
      node.scale(1.15, 0.25, easeOutCubic),
      highlightRing().scale(1.4, 0.35, easeOutCubic),
      highlightRing().opacity(1, 0.2, easeOutCubic),
    );

    yield* waitFor(0.1);

    // Shrink back down and fade-out outline ring
    yield* all(
      node.scale(1.0, 0.25, easeOutCubic),
      highlightRing().scale(0.8, 0.35, easeOutCubic),
      highlightRing().opacity(0, 0.2, easeOutCubic),
    );
  }

  // Traverse 10 (Root)
  yield* highlightNode(node10());
  yield* waitFor(0.15);

  // Traverse 20 (Left Subtree of 10)
  yield* highlightNode(node20());
  yield* waitFor(0.15);

  // Traverse 30 (Right Subtree of 10)
  yield* highlightNode(node30());
  yield* waitFor(0.15);

  // Traverse 40 (Left Subtree of 30)
  yield* highlightNode(node40());
  yield* waitFor(0.15);

  // Traverse 50 (Right Subtree of 30)
  yield* highlightNode(node50());
  yield* waitFor(0.15);

  yield* beginSlide("problem-statement");
});
