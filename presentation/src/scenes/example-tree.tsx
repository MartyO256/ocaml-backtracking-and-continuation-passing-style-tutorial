import { StreamLanguage } from "@codemirror/language";
import { oCaml } from "@codemirror/legacy-modes/mode/mllike";
import { oneDarkHighlightStyle } from "@codemirror/theme-one-dark";
import {
  Circle,
  Code,
  Layout,
  Line,
  LezerHighlighter,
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

const OCamlHighlighter = new LezerHighlighter(
  StreamLanguage.define(oCaml).parser,
  oneDarkHighlightStyle,
);

Code.defaultHighlighter = OCamlHighlighter;

const colors = {
  line: "#7DC4E44D",
  accent: "#4CAF50",
};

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

  const targetRing = createRef<Circle>();

  const ocamlInitialCode =
    `let t : int tree =
  Node 
    { left = Node { left = Empty; value = 20; right = Empty } 
    ; value = 10 
    ; right = Node { left = Empty; value = 30; right = Empty } 
    }` + "\u200B";

  const ocamlWithPredicateCode =
    `let t : int tree =
  Node 
    { left = Node { left = Empty; value = 20; right = Empty } 
    ; value = 10 
    ; right = Node { left = Empty; value = 30; right = Empty } 
    }

let p : int predicate = fun v -> v >= 30` + "\u200B";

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
          <Circle
            ref={targetRing}
            width={100}
            height={100}
            stroke={colors.accent}
            lineWidth={4}
            opacity={0}
            scale={0.8}
            zIndex={10}
          />

          <Line
            ref={line10_20Ref}
            points={[() => node10().position(), () => node20().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
          />

          <Line
            ref={line10_30Ref}
            points={[() => node10().position(), () => node30().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
          />

          <Line
            ref={line20_emptyL}
            points={[() => node20().position(), () => empty20L().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
          />
          <Line
            ref={line20_emptyR}
            points={[() => node20().position(), () => empty20R().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
          />
          <Line
            ref={line30_emptyL}
            points={[() => node30().position(), () => empty30L().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
          />
          <Line
            ref={line30_emptyR}
            points={[() => node30().position(), () => empty30R().position()]}
            stroke={colors.line}
            lineWidth={10}
            end={0}
            lineDash={[15, 15]}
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

  // 1. Révéler le code en premier
  yield* codeRef().opacity(1, 0.5, easeOutCubic);

  // 2. Révéler les nœuds couche par couche (de haut en bas)
  // Racine (10)
  yield* popNodeHandcrafted(node10());

  // Deuxième niveau (20, 30)
  yield* all(popNodeHandcrafted(node20()), popNodeHandcrafted(node30()));

  // Troisième niveau (feuilles Empty)
  yield* all(
    popNodeHandcrafted(empty20L()),
    popNodeHandcrafted(empty20R()),
    popNodeHandcrafted(empty30L()),
    popNodeHandcrafted(empty30R()),
  );

  // 3. Révéler les arêtes (de haut en bas)
  // Arêtes du haut (du nœud 10 vers 20 et 30)
  yield* all(
    line10_20Ref().end(1, 0.4, easeInOutCubic),
    line10_30Ref().end(1, 0.4, easeInOutCubic),
  );

  // Arêtes du bas (des nœuds 20/30 vers les feuilles Empty)
  yield* all(
    line20_emptyL().end(1, 0.4, easeInOutCubic),
    line20_emptyR().end(1, 0.4, easeInOutCubic),
    line30_emptyL().end(1, 0.4, easeInOutCubic),
    line30_emptyR().end(1, 0.4, easeInOutCubic),
  );

  yield* beginSlide("append_predicate");

  const pos30 = node30().position();
  targetRing().position(pos30);

  yield* codeRef().code(ocamlWithPredicateCode, 0.6, easeInOutCubic);
  yield* waitFor(0.4);
  yield* all(
    node30().scale(1.2, 0.4, easeOutElastic),
    targetRing().scale(1.5, 0.4, easeOutElastic),
    targetRing().opacity(1, 0.25, easeOutCubic),
  );

  yield* beginSlide("complete");
});
