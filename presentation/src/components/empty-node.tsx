import { Rect, Txt, Layout, Node, NodeProps } from "@canvas-commons/2d";
import { createRef } from "@canvas-commons/core";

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
          fill={"#a5adcb"}
          stroke={"white"}
          lineWidth={2}
          radius={10}
          shadowColor={"#0f54e040"}
          shadowBlur={10}
          shadowOffset={[0, 0]}
        />
        <Txt
          ref={this.text}
          text={props.label ?? "Empty"}
          fill={"#181926"}
          fontSize={40}
          fontWeight={700}
          fontFamily={"monospace"}
        />
      </Layout>,
    );
  }
}
