import { Circle, Rect, Txt, Layout, Node, NodeProps } from "@canvas-commons/2d";
import { createRef } from "@canvas-commons/core";

export interface TreeNodeProps extends NodeProps {
  value: string;
}

export class TreeNode extends Node {
  public readonly text = createRef<Txt>();

  public constructor(props: TreeNodeProps) {
    super(props);

    this.add(
      <Circle
        size={[100, 100]}
        fill={"#09c2fb"}
        stroke={"white"}
        lineWidth={0}
        shadowColor={"#0f54e080"}
        shadowBlur={20}
        shadowOffset={[0, 0]}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Txt
          text={props.value}
          fill="#181926"
          fontSize={40}
          fontWeight={700}
          fontFamily="monospace"
        />
      </Circle>,
    );
  }
}
