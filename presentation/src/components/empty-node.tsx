import { Rect, Txt, Layout, Node, NodeProps } from "@canvas-commons/2d";
import { createRef } from "@canvas-commons/core";

import { colors, fonts } from "../theme";

export interface EmptyNodeProps extends NodeProps {
  label?: string;
}

export class EmptyNode extends Node {
  public readonly text = createRef<Txt>();
  public readonly rect = createRef<Rect>();

  public constructor(props: EmptyNodeProps) {
    super(props);

    this.add(
      <Layout justifyContent={"center"} alignItems={"center"} size={[160, 70]}>
        <Rect
          ref={this.rect}
          size={[160, 70]}
          fill={colors.background}
          stroke={colors.line}
          lineWidth={3}
          radius={6}
        />
        <Txt
          ref={this.text}
          text={props.label ?? "Empty"}
          fill={colors.muted}
          fontSize={36}
          fontFamily={fonts.mono}
        />
      </Layout>,
    );
  }
}
