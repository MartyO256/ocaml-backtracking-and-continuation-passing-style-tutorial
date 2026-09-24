import { StreamLanguage } from "@codemirror/language";
import { oCaml } from "@codemirror/legacy-modes/mode/mllike";
import { oneDarkHighlightStyle } from "@codemirror/theme-one-dark";
import {
  Circle,
  Code,
  Img,
  Layout,
  LezerHighlighter,
  Line,
  makeScene2D,
  Rect,
  Txt,
} from "@canvas-commons/2d";
import { createRef } from "@canvas-commons/core";

import ocamlLogo from "./../assets/ocaml-colour-logo.svg";

const OCamlHighlighter = new LezerHighlighter(
  StreamLanguage.define(oCaml).parser,
  oneDarkHighlightStyle,
);

Code.defaultHighlighter = OCamlHighlighter;

const codeSnippet = `type 'a tree =
  | Node of
      { left : 'a tree
      ; value : 'a
      ; right : 'a tree
      }
  | Empty

type 'a predicate = 'a -> bool

let rec find (p : 'a predicate) (t : 'a tree) : 'a =
  match t with
  | Node { left; value; right } ->
    if p value then value
    else (
      try find p left with
      | Not_found -> find p right)
  | Empty -> raise Not_found

let rec find_cps
          (p : 'a predicate)
          (t : 'a tree)
          (success : 'a -> 'b)
          (failure : unit -> 'b)
  : 'b
  =
  match t with
  | Node { left; value; right } ->
    if p value then success value
    else find_cps p left success
        (fun () -> find_cps p right success failure)
  | Empty -> failure ()

let t : int tree =
  Node
    { left = Node { left = Empty; value = 20; right = Empty }
    ; value = 10
    ; right = Node { left = Empty; value = 30; right = Empty }
    }

let p : int predicate = fun v -> v >= 30

let _ = find_cps p t (fun v -> v) (fun () -> -1)`;

const colors = {
  bg: "rgb(3 3 3)",
  leftPanelBg: "#0a0f1d", // Dark bluish-grey
  textBright: "#F3F4F6",
  accentBlue: "#6c9aea",
  ocamlOrange: "#EC6813",
  treeLineDefault: "#2A304E",
  treeLinePath: "#EC6813",
  treeNodeBg: "#121526",
  treeNodeBorder: "#2A304E",
  dfsPathNode: "#EC6813",
  targetSuccess: "#4CAF50",
};

export default makeScene2D(function* (view) {
  const container = createRef<Rect>();

  view.add(
    <Rect
      ref={container}
      width={1920}
      height={1080}
      fill={colors.bg}
      clip={true}
    >
      {/* --- BACKGROUND ABSTRACT DFS TREE --- */}
      <Layout
        position={[320, 0]}
        rotation={-16}
        skew={[18, -8]}
        scale={1.65}
        opacity={0.25}
      >
        <Line
          points={[
            [0, -220],
            [-260, -40],
          ]}
          stroke={colors.treeLineDefault}
          lineWidth={8}
          lineDash={[16, 12]}
        />
        <Line
          points={[
            [-260, -40],
            [-400, 160],
          ]}
          stroke={colors.treeLineDefault}
          lineWidth={6}
          lineDash={[12, 10]}
        />
        <Line
          points={[
            [-260, -40],
            [-120, 160],
          ]}
          stroke={colors.treeLineDefault}
          lineWidth={6}
          lineDash={[12, 10]}
        />
        <Line
          points={[
            [260, -40],
            [400, 160],
          ]}
          stroke={colors.treeLineDefault}
          lineWidth={6}
          lineDash={[12, 10]}
        />

        {/* DFS Traversal Path */}
        <Line
          points={[
            [0, -220],
            [260, -40],
          ]}
          stroke={colors.treeLinePath}
          lineWidth={10}
        />
        <Line
          points={[
            [260, -40],
            [120, 160],
          ]}
          stroke={colors.treeLinePath}
          lineWidth={10}
        />

        {/* Nodes */}
        <Circle
          x={-260}
          y={-40}
          width={80}
          height={80}
          fill={colors.treeNodeBg}
          stroke={colors.treeNodeBorder}
          lineWidth={5}
        />
        <Circle
          x={-400}
          y={160}
          width={70}
          height={70}
          fill={colors.treeNodeBg}
          stroke={colors.treeNodeBorder}
          lineWidth={5}
        />
        <Circle
          x={-120}
          y={160}
          width={70}
          height={70}
          fill={colors.treeNodeBg}
          stroke={colors.treeNodeBorder}
          lineWidth={4}
        />
        <Circle
          x={400}
          y={160}
          width={70}
          height={70}
          fill={colors.treeNodeBg}
          stroke={colors.treeNodeBorder}
          lineWidth={4}
        />

        <Circle
          x={0}
          y={-220}
          width={90}
          height={90}
          fill={colors.treeNodeBg}
          stroke={colors.dfsPathNode}
          lineWidth={8}
          shadowColor={colors.dfsPathNode}
          shadowBlur={15}
        />
        <Circle
          x={260}
          y={-40}
          width={85}
          height={85}
          fill={colors.treeNodeBg}
          stroke={colors.dfsPathNode}
          lineWidth={8}
          shadowColor={colors.dfsPathNode}
          shadowBlur={15}
        />
        <Circle
          x={120}
          y={160}
          width={100}
          height={100}
          fill={colors.treeNodeBg}
          stroke={colors.targetSuccess}
          lineWidth={10}
          shadowColor={colors.targetSuccess}
          shadowBlur={35}
        />
      </Layout>

      {/* --- ANGLED LEFT PANEL (NO BORDER LINE) --- */}
      <Rect
        position={[-650, 0]}
        rotation={6}
        width={900}
        height={1500}
        fill={colors.leftPanelBg}
        opacity={0.432}
        padding={[60, 48]}
        clip={true}
      >
        <Code
          code={codeSnippet}
          highlighter={OCamlHighlighter}
          fontSize={19}
          fontFamily="monospace"
        />
      </Rect>

      {/* --- FOREGROUND CONTENT CONTAINER (PERFECTLY CENTERED) --- */}
      <Layout
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        position={[0, 0]}
        gap={36}
        width={1600}
        layout
      >
        {/* Main Title Block */}
        <Layout direction={"column"} alignItems={"center"} gap={28} layout>
          <Layout direction={"row"} alignItems={"center"} gap={36} layout>
            <Txt
              text="Backtracking in"
              fontSize={135}
              fontFamily="sans-serif"
              fontWeight={900}
              fill={colors.textBright}
            />
            <Img src={ocamlLogo} height={145} />
          </Layout>

          {/* Orange Accent Line */}
          <Rect width={1150} height={8} fill={colors.ocamlOrange} radius={4} />
        </Layout>

        {/* Subtitle */}
        <Txt
          text="Exceptions vs. Continuation-Passing Style"
          fontSize={48}
          fontFamily="monospace"
          fontWeight={700}
          fill={colors.accentBlue}
          textAlign={"center"}
        />
      </Layout>
    </Rect>,
  );
});
