"use client";

import { merge } from "yummacss/merge";
import { RADIUS, useAnimated, useShape } from "./style";

type Kind = "line" | "block" | "circle";
type Variant = "default" | "subtle";

const PULSE = "an:pulse adu:1000 atf:io aic:i @prm:an:none";

const SIZES: Record<Kind, string> = {
  line: "h:3 w:100%",
  block: "h:8 w:24",
  circle: "w:10 h:10",
};

const VARIANTS: Record<Variant, string> = {
  default: "bg:line",
  subtle: "bg:well",
};

export interface SkeletonProps {
  /**
   * Corner radius, plus a default size: `line` for text, `block` for a control
   * or thumbnail, `circle` for an avatar. Change the size with `dimensions`.
   */
  shape?: Kind;
  /** `subtle` is one step lighter, for the secondary line in a pair. */
  variant?: Variant;
  /**
   * Replaces the shape's default size, as literal width and height utilities:
   * `"w:9 h:9"`. It replaces rather than adds to them, because a second width
   * class would not reliably win: which of two utilities applies is decided by
   * the stylesheet's rule order, not by their order in the attribute. Spelled
   * out in full rather than built from a scale value, so the class scanner can
   * see it in your source.
   */
  dimensions?: string;
  /**
   * The pulse. Turn it off for a static placeholder, or when the user has asked
   * for reduced motion. Inherits the nearest `Provider`.
   */
  animated?: boolean;
  /**
   * Seconds to offset the pulse by. Stagger a list with `delay={index * 0.15}`
   * so its rows do not beat in unison.
   */
  delay?: number;
  /**
   * Extra classes. `merge` folds them in last, so one here replaces the
   * component's own class for the same utility.
   */
  className?: string;
}

/**
 * A placeholder for content that has not arrived yet, in three shapes and two
 * variants, with a pulse you can stagger or switch off.
 */
export default function SkeletonBase({
  shape = "line",
  variant = "default",
  dimensions,
  animated: animatedProp,
  delay = 0,
  className,
}: SkeletonProps) {
  const animated = useAnimated(animatedProp);
  // a line rounds like a chip and a block like a control, in the nearest Shape
  const corner = useShape();
  const radius =
    shape === "circle" ? "br:9999" : shape === "line" ? RADIUS.chip[corner] : RADIUS.control[corner];
  const classes = merge(
    radius,
    dimensions ?? SIZES[shape],
    VARIANTS[variant],
    className,
  );

  if (!animated) return <div aria-hidden className={classes} />;

  return (
    <div
      aria-hidden
      className={`${classes} ${PULSE}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    />
  );
}
