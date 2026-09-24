import { Layout, Line, Rect, Txt, makeScene2D } from "@canvas-commons/2d";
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

const colors = {
  line: "#7DC4E44D",
  tryText: "#E06C75",
  withText: "#61AFEF",
  callStackText: "#181926",
  callStackTitle: "#ABB2BF",
  errorText: "#E06C75",
  successText: "#98C379",
  labelBg: "#1e222a",
  labelBorder: "#3E4451",
  stackBg: "#21252B",
  stackFrameBg: "#61AFEF",
  stackBorder: "#3E4451",
};

export default makeScene2D(function* (view) {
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

  const tryBox = createRef<Rect>();
  const withBox = createRef<Rect>();
  const tryLabel = createRef<Txt>();
  const withLabel = createRef<Txt>();

  const stackContainer = createRef<Rect>();
  const stackFrame1 = createRef<Rect>();
  const replacementFrame = createRef<Rect>();
  const replacementText = createRef<Txt>();
  const stackFrame2 = createRef<Rect>();
  const stackFrame3 = createRef<Rect>();
  const stackText1 = createRef<Txt>();
  const stackText2 = createRef<Txt>();
  const stackText3 = createRef<Txt>();

  view.add(
    <Layout
      direction={"column"}
      alignItems={"center"}
      justifyContent={"center"}
      width={"100%"}
      height={"100%"}
    >
      <Rect
        ref={stackContainer}
        position={[600, -310]}
        direction={"column"}
        layout
        padding={16}
        gap={16}
        fill={colors.stackBg}
        stroke={colors.labelBorder}
        lineWidth={2}
        radius={12}
        opacity={0}
        zIndex={30}
      >
        <Txt
          text="Call Stack"
          fontSize={40}
          fontFamily="monospace"
          fontWeight={700}
          fill={colors.callStackTitle}
          marginBottom={4}
        />

        <Rect
          ref={stackFrame1}
          layout
          width={300}
          height={65}
          alignItems="center"
          justifyContent="center"
          fill={colors.stackFrameBg}
          stroke={colors.stackBorder}
          lineWidth={2}
          radius={8}
          opacity={0}
          scale={0.8}
        >
          <Txt
            ref={stackText1}
            text="find 10"
            fontSize={30}
            fontFamily="monospace"
            fontWeight={600}
            fill={colors.callStackText}
          />
        </Rect>

        <Rect
          ref={stackFrame2}
          layout
          width={300}
          height={65}
          alignItems="center"
          justifyContent="center"
          fill={colors.stackFrameBg}
          stroke={colors.stackBorder}
          lineWidth={2}
          radius={8}
          opacity={0}
          scale={0.8}
        >
          <Txt
            ref={stackText2}
            text="find 20"
            fontSize={30}
            fontFamily="monospace"
            fontWeight={600}
            fill={colors.callStackText}
          />
        </Rect>

        <Rect
          ref={stackFrame3}
          layout
          width={300}
          height={65}
          alignItems="center"
          justifyContent="center"
          fill={colors.stackFrameBg}
          stroke={colors.stackBorder}
          lineWidth={2}
          radius={8}
          opacity={0}
          scale={0.8}
        >
          <Txt
            ref={stackText3}
            text="find Empty"
            fontSize={30}
            fontFamily="monospace"
            fontWeight={600}
            fill={colors.callStackText}
          />
        </Rect>
      </Rect>

      <Layout
        width={"100%"}
        height={600}
        alignItems="center"
        justifyContent="center"
      >
        <Line
          ref={line10_20Ref}
          points={[
            () => [node10().position().x, node10().position().y],
            () => [node20().position().x, node20().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />
        <Line
          ref={line10_30Ref}
          points={[
            () => [node10().position().x, node10().position().y],
            () => [node30().position().x, node30().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />

        <Line
          ref={line20_emptyL}
          points={[
            () => [node20().position().x, node20().position().y],
            () => [empty20L().position().x, empty20L().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />
        <Line
          ref={line20_emptyR}
          points={[
            () => [node20().position().x, node20().position().y],
            () => [empty20R().position().x, empty20R().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />

        <Line
          ref={line30_emptyL}
          points={[
            () => [node30().position().x, node30().position().y],
            () => [empty30L().position().x, empty30L().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />
        <Line
          ref={line30_emptyR}
          points={[
            () => [node30().position().x, node30().position().y],
            () => [empty30R().position().x, empty30R().position().y],
          ]}
          stroke={colors.line}
          lineWidth={8}
          end={0}
          lineDash={[12, 12]}
        />

        <TreeNode
          ref={node10}
          value={"10"}
          x={0}
          y={-220}
          opacity={0}
          scale={0.7}
        />

        <TreeNode
          ref={node20}
          value={"20"}
          x={-360}
          y={0}
          opacity={0}
          scale={0.7}
        />

        <TreeNode
          ref={node30}
          value={"30"}
          x={360}
          y={0}
          opacity={0}
          scale={0.7}
        />

        <EmptyNode ref={empty20L} x={-520} y={220} opacity={0} scale={0.7} />
        <EmptyNode ref={empty20R} x={-200} y={220} opacity={0} scale={0.7} />
        <EmptyNode ref={empty30L} x={200} y={220} opacity={0} scale={0.7} />
        <EmptyNode ref={empty30R} x={520} y={220} opacity={0} scale={0.7} />

        <Rect
          ref={tryBox}
          layout
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          padding={[6, 14]}
          fill={colors.labelBg}
          stroke={colors.tryText}
          lineWidth={2}
          opacity={0}
          radius={8}
          zIndex={20}
        >
          <Txt
            ref={tryLabel}
            text="("
            fontSize={24}
            fontFamily="monospace"
            fontWeight={700}
            fill={colors.tryText}
          />
        </Rect>

        <Rect
          ref={withBox}
          layout
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          padding={[6, 14]}
          fill={colors.labelBg}
          stroke={colors.withText}
          lineWidth={2}
          opacity={0}
          radius={8}
          zIndex={20}
        >
          <Txt
            ref={withLabel}
            text=")"
            fontSize={24}
            fontFamily="monospace"
            fontWeight={700}
            fill={colors.withText}
          />
        </Rect>
      </Layout>
    </Layout>,
  );

  view.add(
    <Rect
      ref={replacementFrame}
      width={300}
      height={65}
      alignItems="center"
      justifyContent="center"
      fill={colors.stackFrameBg}
      stroke={colors.stackBorder}
      lineWidth={2}
      radius={8}
      opacity={0}
      zIndex={100}
    >
      <Txt
        ref={replacementText}
        text="find 30"
        fontSize={30}
        fontFamily="monospace"
        fontWeight={600}
        fill={colors.callStackText}
      />
    </Rect>,
  );

  function* shakeNodeOnly(node: { position: any }) {
    const orig = node.position();
    const origX = orig.x;
    const origY = orig.y;
    const distance = 10;
    const duration = 0.05;

    yield* node.position([origX - distance, origY], duration);
    yield* node.position([origX + distance, origY], duration);
    yield* node.position([origX - distance, origY], duration);
    yield* node.position([origX + distance, origY], duration);
    yield* node.position([origX, origY], duration);
  }

  function* moveTraversalTo(
    targetNode: { position: () => { x: number; y: number } },
    tryTextVal: string,
    withTextVal: string,
    duration = 0.4,
  ) {
    const pos = targetNode.position();
    const tryOffset = 90 + tryTextVal.length * 7;
    const withOffset = 90 + withTextVal.length * 7;

    yield* all(
      tryLabel().text(tryTextVal, duration),
      withLabel().text(withTextVal, duration),
      tryBox().position([pos.x - tryOffset, pos.y], duration, easeInOutCubic),
      withBox().position([pos.x + withOffset, pos.y], duration, easeInOutCubic),
    );
  }

  function* pushFrame(frame: Rect, textObj: Txt, label: string) {
    textObj.text(label);
    yield* all(
      frame.opacity(1, 0.25, easeOutCubic),
      frame.scale(1, 0.25, easeOutElastic),
    );
  }

  function* popFrame(frame: Rect) {
    yield* all(
      frame.opacity(0, 0.2, easeOutCubic),
      frame.scale(0.8, 0.2, easeOutCubic),
    );
  }

  const revealNode = (node: TreeNode | EmptyNode) =>
    all(
      node.opacity(1, 0.4, easeOutCubic),
      node.scale(1.0, 0.45, easeOutElastic),
    );

  yield* slideTransition(Direction.Right);

  yield* all(
    revealNode(node10()),
    revealNode(node20()),
    revealNode(node30()),
    revealNode(empty20L()),
    revealNode(empty20R()),
    revealNode(empty30L()),
    revealNode(empty30R()),
    line10_20Ref().end(1, 0.4, easeInOutCubic),
    line10_30Ref().end(1, 0.4, easeInOutCubic),
    line20_emptyL().end(1, 0.4, easeInOutCubic),
    line20_emptyR().end(1, 0.4, easeInOutCubic),
    line30_emptyL().end(1, 0.4, easeInOutCubic),
    line30_emptyR().end(1, 0.4, easeInOutCubic),
  );

  yield* beginSlide("1_node10_start");

  const pos10 = node10().position();
  tryBox().position([pos10.x - 77, pos10.y]);
  tryLabel().text("(");
  withBox().position([pos10.x + 77, pos10.y]);
  withLabel().text(")");

  yield* all(
    stackContainer().opacity(1, 0.4, easeOutCubic),
    tryBox().opacity(1, 0.3, easeOutCubic),
    withBox().opacity(1, 0.3, easeOutCubic),
    pushFrame(stackFrame1(), stackText1(), "find 10"),
  );

  yield* beginSlide("2_node20_descend");

  yield* all(
    moveTraversalTo(node20(), "try (", ") with"),
    pushFrame(stackFrame2(), stackText2(), "find 20"),
  );

  yield* beginSlide("3_empty20L_exception");

  yield* all(
    moveTraversalTo(empty20L(), "try (try (", ") with) with"),
    pushFrame(stackFrame3(), stackText3(), "find Empty"),
  );
  yield* shakeNodeOnly(empty20L());

  yield* beginSlide("4_backtrack_node20");

  yield* all(
    moveTraversalTo(node20(), "try (", ") with"),
    popFrame(stackFrame3()),
  );

  yield* beginSlide("5_backtrack_node20");

  const targetPos20 = stackFrame2().absolutePosition();
  replacementText().text("find Empty");
  replacementFrame().absolutePosition([targetPos20.x + 350, targetPos20.y]);

  yield* all(
    moveTraversalTo(empty20R(), "try (", ") with"),
    replacementFrame().opacity(1, 0.5, easeOutCubic),
    replacementFrame().absolutePosition(targetPos20, 1, easeOutCubic),
  );

  stackText2().text("find Empty");
  replacementFrame().opacity(0);

  yield* shakeNodeOnly(empty20R());

  yield* beginSlide("6_backtrack_node20_fail");

  yield* all(
    moveTraversalTo(node20(), "try (", ") with"),
    popFrame(stackFrame2()),
  );

  yield* waitFor(0.3);

  yield* all(moveTraversalTo(node10(), "(", ")"), popFrame(stackFrame2()));

  yield* beginSlide("7_node30_success");

  const targetPos10 = stackFrame1().absolutePosition();
  replacementText().text("find 30");
  replacementFrame().absolutePosition([targetPos10.x + 350, targetPos10.y]);

  yield* all(
    moveTraversalTo(node30(), "(", ")"),
    replacementFrame().opacity(1, 0.5, easeOutCubic),
    replacementFrame().absolutePosition(targetPos10, 1, easeOutCubic),
  );

  stackText1().text("find 30");
  replacementFrame().opacity(0);

  yield* beginSlide("8_node30_success");

  yield* all(
    node30().scale(1.2, 0.3, easeOutElastic),
    tryBox().opacity(0, 0.3),
    withBox().opacity(0, 0.3),
    popFrame(stackFrame1()),
  );

  yield* beginSlide("complete");
});
