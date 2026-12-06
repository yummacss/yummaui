"use client";

import { ScrollArea } from "@base-ui/react/scroll-area";
import type { ReactNode } from "react";
import { merge } from "stylecent/merge";
import { FOCUS, RADIUS, useAnimated, useShape } from "./style";

// a capsule cannot hold a scrolling list
const SHAPES = ["none", "rounded"] as const;

export interface ScrollAreaProps {
  /** What scrolls. */
  children?: ReactNode;
  /**
   * Corner radius on the focus outline. Inherits the nearest `Provider`; under
   * `pill`, `rounded`.
   */
  shape?: (typeof SHAPES)[number];
  /**
   * The scrollbar fading in while you hover or scroll. Turn it off for a
   * scrollbar that is simply there, or when the user has asked for reduced
   * motion. Inherits the nearest `Provider`.
   */
  animated?: boolean;
  /**
   * Extra classes on the area, folded in last by `merge`, so they replace the
   * component's own class for the same utility.
   */
  className?: string;
  /**
   * The focus outline: `true` draws it, `false` removes it and the danger,
   * error & success tints, and Stylecent utilities restyle it on every
   * focusable part; removing it fails WCAG 2.4.7.
   */
  focus?: boolean | string;
}

/**
 * Content that scrolls inside whatever holds it, with a thin scrollbar that
 * shows while you hover or scroll.
 */
export default function ScrollAreaBase({
  children,
  shape: shapeProp,
  animated: animatedProp,
  className,
  focus = true,
}: ScrollAreaProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp, SHAPES);
  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";

  return (
    <ScrollArea.Root className={merge("w:100% h:72 c:label", className)}>
      <ScrollArea.Viewport
        className={merge(outline, "h:100% bw:1 bc:transparent", RADIUS.popup[shape])}
      >
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        orientation="vertical"
        className={merge(
          "d:f jc:c w:2 py:1",
          animated
            ? "o:0 tp:o tdu:200 ttf:io hovering:o:100 scrolling:o:100 scrolling:tdu:0 @prm:tp:none"
            : "o:100",
        )}
      >
        <ScrollArea.Thumb className="w:1 br:9999 bg:hint/50" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
