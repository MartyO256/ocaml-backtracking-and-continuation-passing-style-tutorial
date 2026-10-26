import {
  Code,
  Layout,
  Line,
  makeScene2D,
} from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  Direction,
  easeInOutCubic,
  easeOutCubic,
  easeOutElastic,
  slideTransition,
  waitFor,
} from "@canvas-commons/core";
import { TreeNode } from "../components/tree-node";
import { EmptyNode } from "../components/empty-node";
import { colors } from "../theme";
import { ocamlHighlighter } from "../vscode-highlighter";

Code.defaultHighlighter = ocamlHighlighter;

export default makeScene2D(function* (view) {
  const codeRef = createRef<Code>();

  const treeContainer = createRef<Layout>();
  const node10 = createRef<TreeNode>();
  const node20 = createRef<TreeNode>();
  const node30 = createRef<TreeNode>();

  const empty20L = createRef<EmptyNode>();
  const empty20R = createRef<EmptyNode>();
  const empty30L = createRef<EmptyNode>();
  const empty30R = createRef<EmptyNode>();

  const line10_20Ref = createRef<Line>();
  const line10_30Ref = createRef<Line>();
  const line20_emptyL = createRef<Line>();
  const line20_emptyR = createRef<Line>();
  const line30_emptyL = createRef<Line>();
  const line30_emptyR = createRef<Line>();

  const ocamlInitialCode =
    `let t : int tree =
  Node 
    { left = Node { left = Empty; value = 20; right = Empty } 
    ; value = 10 
    ; right = Node { left = Empty; value = 30; right = Empty } 
    }`;

  const ocamlWithPredicateCode =
    `let t : int tree =
  Node 
    { left = Node { left = Empty; value = 20; right = Empty } 
    ; value = 10 
    ; right = Node { left = Empty; value = 30; right = Empty } 
    }

let p : int predicate = fun v -> v >= 30`;

  view.add(
    <Layout
      direction={"column"}
      alignItems={"center"}
      justifyContent={"space-evenly"}
      padding={60}
      width={"100%"}
      height={"100%"}
      layout
    >
      <Layout
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        width={"100%"}
        layout
      >
        <Code
          ref={codeRef}
          code={ocamlInitialCode}
          fontSize={32}
          lineHeight={48}
          fontFamily="monospace"
          opacity={0}
        />
      </Layout>

      <Layout
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        width={"100%"}
        height={320}
        layout
      >
        <Layout ref={treeContainer} layout={false}>
          <Line
            ref={line10_20Ref}
            points={[() => node10().position(), () => node20().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <Line
            ref={line10_30Ref}
            points={[() => node10().position(), () => node30().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <Line
            ref={line20_emptyL}
            points={[() => node20().position(), () => empty20L().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />
          <Line
            ref={line20_emptyR}
            points={[() => node20().position(), () => empty20R().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />
          <Line
            ref={line30_emptyL}
            points={[() => node30().position(), () => empty30L().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />
          <Line
            ref={line30_emptyR}
            points={[() => node30().position(), () => empty30R().position()]}
            stroke={colors.line}
            lineWidth={4}
            end={0}
          />

          <TreeNode
            ref={node10}
            value={"10"}
            x={0}
            y={-100}
            opacity={0}
            scale={0.7}
          />

          <TreeNode
            ref={node20}
            value={"20"}
            x={-200}
            y={20}
            opacity={0}
            scale={0.7}
          />

          <TreeNode
            ref={node30}
            value={"30"}
            x={200}
            y={20}
            opacity={0}
            scale={0.7}
          />

          <EmptyNode ref={empty20L} x={-300} y={170} opacity={0} scale={0.7} />
          <EmptyNode ref={empty20R} x={-100} y={170} opacity={0} scale={0.7} />
          <EmptyNode ref={empty30L} x={100} y={170} opacity={0} scale={0.7} />
          <EmptyNode ref={empty30R} x={300} y={170} opacity={0} scale={0.7} />
        </Layout>
      </Layout>
    </Layout>,
  );

  const popNodeHandcrafted = (node: TreeNode | EmptyNode) =>
    all(
      node.opacity(1, 0.25, easeOutCubic),
      node.scale(1.0, 0.45, easeOutElastic),
    );

  yield* slideTransition(Direction.Right);

  yield* codeRef().opacity(1, 0.5, easeOutCubic);

  yield* popNodeHandcrafted(node10());

  yield* all(popNodeHandcrafted(node20()), popNodeHandcrafted(node30()));

  yield* all(
    popNodeHandcrafted(empty20L()),
    popNodeHandcrafted(empty20R()),
    popNodeHandcrafted(empty30L()),
    popNodeHandcrafted(empty30R()),
  );

  yield* all(
    line10_20Ref().end(1, 0.4, easeInOutCubic),
    line10_30Ref().end(1, 0.4, easeInOutCubic),
  );

  yield* all(
    line20_emptyL().end(1, 0.4, easeInOutCubic),
    line20_emptyR().end(1, 0.4, easeInOutCubic),
    line30_emptyL().end(1, 0.4, easeInOutCubic),
    line30_emptyR().end(1, 0.4, easeInOutCubic),
  );

  yield* beginSlide("append_predicate");

  yield* codeRef().code(ocamlWithPredicateCode, 0.6, easeInOutCubic);
  yield* waitFor(0.4);
  yield* all(
    node30().scale(1.2, 0.4, easeOutElastic),
    node30().circle().stroke(colors.success, 0.25, easeOutCubic),
    node30().circle().fill(colors.success, 0.25, easeOutCubic),
    node30().text().fill(colors.background, 0.25, easeOutCubic),
  );

  yield* beginSlide("complete");
});
