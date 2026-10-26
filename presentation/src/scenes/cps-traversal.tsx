import { Layout, Line, Rect, Txt, makeScene2D } from "@canvas-commons/2d";
import {
  all,
  beginSlide,
  createRef,
  Direction,
  easeInOutCubic,
  easeOutCubic,
  sequence,
  slideTransition,
  waitFor,
} from "@canvas-commons/core";
import { TreeNode } from "../components/tree-node";
import { EmptyNode } from "../components/empty-node";
import { colors, fonts } from "../theme";

// The same search as the exception traversal, run with find_cps.
//
// Every call in find_cps is a tail call, so the call stack never holds more
// than one frame. What the exception version keeps in nested try frames lives
// here in the failure continuation: one closure per right subtree still to
// try.

const ROW_HEIGHT = 56;
const ROW_SPACING = 12;
const PENDING_DASH = [10, 8];

type SearchNode = TreeNode | EmptyNode;

function shapeOf(node: SearchNode) {
  return node instanceof TreeNode ? node.circle() : node.rect();
}

export default makeScene2D(function* (view) {
  const node10 = createRef<TreeNode>();
  const node20 = createRef<TreeNode>();
  const node30 = createRef<TreeNode>();

  const empty20L = createRef<EmptyNode>();
  const empty20R = createRef<EmptyNode>();
  const empty30L = createRef<EmptyNode>();
  const empty30R = createRef<EmptyNode>();

  const edges = Array.from({ length: 6 }, () => createRef<Line>());

  const panel = createRef<Layout>();
  const stackFrame = createRef<Rect>();
  const stackText = createRef<Txt>();

  // Failure continuation, newest closure first. Each closure wraps the one
  // below it; the bottom row is the failure passed in by the caller.
  const chainRows = Array.from({ length: 3 }, () => createRef<Layout>());
  const chainBoxes = Array.from({ length: 3 }, () => createRef<Rect>());
  const chainTexts = Array.from({ length: 3 }, () => createRef<Txt>());
  const [newestRow, olderRow, callerRow] = [0, 1, 2];

  const heading = (text: string) => (
    <Txt
      text={text}
      fontSize={32}
      fontFamily={fonts.sans}
      fontWeight={500}
      fill={colors.muted}
      marginBottom={14}
    />
  );

  const edge = (
    index: number,
    from: () => SearchNode,
    to: () => SearchNode,
  ) => (
    <Line
      ref={edges[index]}
      points={[() => from().position(), () => to().position()]}
      stroke={colors.line}
      lineWidth={4}
      end={0}
    />
  );

  view.add(
    <>
      <Layout x={-440} y={20}>
        {edge(0, node10, node20)}
        {edge(1, node10, node30)}
        {edge(2, node20, empty20L)}
        {edge(3, node20, empty20R)}
        {edge(4, node30, empty30L)}
        {edge(5, node30, empty30R)}

        <TreeNode ref={node10} value={"10"} x={0} y={-220} opacity={0} />
        <TreeNode ref={node20} value={"20"} x={-260} y={0} opacity={0} />
        <TreeNode ref={node30} value={"30"} x={260} y={0} opacity={0} />

        <EmptyNode ref={empty20L} x={-380} y={220} opacity={0} />
        <EmptyNode ref={empty20R} x={-140} y={220} opacity={0} />
        <EmptyNode ref={empty30L} x={140} y={220} opacity={0} />
        <EmptyNode ref={empty30R} x={380} y={220} opacity={0} />
      </Layout>

      <Layout
        ref={panel}
        x={520}
        y={20}
        width={640}
        height={420}
        direction={"column"}
        alignItems={"start"}
        justifyContent={"start"}
        opacity={0}
        layout
      >
        {heading("Call Stack")}
        <Rect
          ref={stackFrame}
          width={420}
          height={65}
          alignItems={"center"}
          justifyContent={"center"}
          fill={colors.surface}
          stroke={colors.line}
          lineWidth={2}
          radius={4}
          layout
        >
          <Txt
            ref={stackText}
            text="find_cps 10"
            fontSize={30}
            fontFamily={fonts.mono}
            fill={colors.text}
          />
        </Rect>

        <Layout height={56} />
        {heading("Failure Continuation")}
        {chainRows.map((row, i) => (
          <Layout
            ref={row}
            height={i === callerRow ? ROW_HEIGHT + ROW_SPACING : 0}
            opacity={i === callerRow ? 1 : 0}
            clip
            layout
          >
            <Rect
              ref={chainBoxes[i]}
              width={560}
              height={ROW_HEIGHT}
              alignItems={"center"}
              padding={[0, 20]}
              fill={colors.surface}
              stroke={i === callerRow ? colors.line : colors.accent}
              lineWidth={2}
              lineDash={i === callerRow ? [] : PENDING_DASH}
              radius={4}
              layout
            >
              <Txt
                ref={chainTexts[i]}
                text={i === callerRow ? "failure" : ""}
                fontSize={28}
                fontFamily={fonts.mono}
                fill={i === callerRow ? colors.muted : colors.text}
              />
            </Rect>
          </Layout>
        ))}
      </Layout>
    </>,
  );

  // Node states: current (solid accent), pending in the failure continuation
  // (dashed accent), visited (dimmed).
  function* markCurrent(node: SearchNode) {
    const shape = shapeOf(node);
    shape.lineDash([]);
    yield* all(
      shape.stroke(colors.accent, 0.3, easeOutCubic),
      shape.lineWidth(5, 0.3, easeOutCubic),
    );
  }

  function* markPending(node: SearchNode) {
    const shape = shapeOf(node);
    shape.lineDash(PENDING_DASH);
    yield* all(
      shape.stroke(colors.accent, 0.3, easeOutCubic),
      shape.lineWidth(3, 0.3, easeOutCubic),
    );
  }

  function* markVisited(node: SearchNode) {
    const shape = shapeOf(node);
    yield* all(
      shape.stroke(colors.line, 0.3, easeOutCubic),
      shape.lineWidth(3, 0.3, easeOutCubic),
    );
  }

  // Swap a label's text with a quick fade, so no half-typed text shows.
  function* swapText(txt: Txt, text: string) {
    if (txt.text() === text) {
      return;
    }
    yield* txt.opacity(0, 0.15, easeOutCubic);
    txt.text(text);
    yield* txt.opacity(1, 0.2, easeOutCubic);
  }

  // A tail call: the single frame is reused, only its contents change.
  function* replaceFrame(label: string) {
    yield* all(
      swapText(stackText(), label),
      sequence(
        0.2,
        stackFrame().stroke(colors.accent, 0.2, easeOutCubic),
        stackFrame().stroke(colors.line, 0.4, easeOutCubic),
      ),
    );
  }

  function* pushClosure(row: number, label: string) {
    chainTexts[row]().text(label);
    yield* all(
      chainRows[row]().height(ROW_HEIGHT + ROW_SPACING, 0.4, easeInOutCubic),
      chainRows[row]().opacity(1, 0.4, easeOutCubic),
    );
  }

  // Calling failure () runs the newest closure and drops it from the chain.
  function* popClosure(row: number) {
    yield* all(
      chainBoxes[row]().fill(colors.accent, 0.2, easeOutCubic),
      chainTexts[row]().fill(colors.background, 0.2, easeOutCubic),
    );
    yield* waitFor(0.15);
    yield* all(
      chainRows[row]().height(0, 0.4, easeInOutCubic),
      chainRows[row]().opacity(0, 0.3, easeOutCubic),
    );
    chainBoxes[row]().fill(colors.surface);
    chainTexts[row]().fill(colors.text);
  }

  yield* slideTransition(Direction.Right);

  const nodes = [
    node10(),
    node20(),
    node30(),
    empty20L(),
    empty20R(),
    empty30L(),
    empty30R(),
  ];
  yield* all(
    ...nodes.map((node) => node.opacity(1, 0.4, easeOutCubic)),
    ...edges.map((line) => line().end(1, 0.4, easeInOutCubic)),
  );

  yield* beginSlide("1_start_node10");

  yield* all(panel().opacity(1, 0.4, easeOutCubic), markCurrent(node10()));

  yield* beginSlide("2_descend_node20");

  // p 10 = false: go left, and remember the right subtree in a new closure.
  yield* all(
    markVisited(node10()),
    markCurrent(node20()),
    markPending(node30()),
    replaceFrame("find_cps 20"),
    pushClosure(olderRow, "fun () -> find_cps 30"),
  );

  yield* beginSlide("3_descend_empty20L");

  yield* all(
    markVisited(node20()),
    markCurrent(empty20L()),
    markPending(empty20R()),
    replaceFrame("find_cps Empty"),
    pushClosure(newestRow, "fun () -> find_cps Empty"),
  );

  yield* beginSlide("4_failure_to_empty20R");

  // failure (): jump straight to the right subtree. Nothing returns to 20.
  yield* popClosure(newestRow);
  yield* all(
    markVisited(empty20L()),
    markCurrent(empty20R()),
    replaceFrame("find_cps Empty"),
  );

  yield* beginSlide("5_failure_to_node30");

  yield* popClosure(olderRow);
  yield* all(
    markVisited(empty20R()),
    markCurrent(node30()),
    replaceFrame("find_cps 30"),
  );

  yield* beginSlide("6_success");

  // p 30 = true: success 30. The caller's failure is never called.
  yield* all(
    node30().circle().stroke(colors.success, 0.3, easeOutCubic),
    node30().circle().fill(colors.success, 0.3, easeOutCubic),
    node30().text().fill(colors.background, 0.3, easeOutCubic),
    replaceFrame("success 30"),
    chainRows[callerRow]().opacity(0.4, 0.4, easeOutCubic),
  );

  yield* waitFor(0.2);

  yield* beginSlide("complete");
});
