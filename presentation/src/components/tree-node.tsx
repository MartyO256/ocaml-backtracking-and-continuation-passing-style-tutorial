import { Circle, Txt, Node, NodeProps } from "@canvas-commons/2d";
import { createRef } from "@canvas-commons/core";

import { colors, fonts } from "../theme";

export interface TreeNodeProps extends NodeProps {
  value: string;
}

export class TreeNode extends Node {
  public readonly circle = createRef<Circle>();
  public readonly text = createRef<Txt>();

  public constructor(props: TreeNodeProps) {
    super(props);

    this.add(
      <Circle
        ref={this.circle}
        size={[100, 100]}
        fill={colors.surface}
        stroke={colors.text}
        lineWidth={3}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Txt
          ref={this.text}
          text={props.value}
          fill={colors.text}
          fontSize={38}
          fontWeight={600}
          fontFamily={fonts.mono}
        />
      </Circle>,
    );
  }
}
