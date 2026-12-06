"use client";

import { merge } from "stylecent/merge";
import Meter from "./meter";
import { RADIUS, type Shape, useAnimated, useShape } from "./style";

export interface UsageMeterProps {
  /** How much of the allowance is used, in percent. */
  value: number;
  /** What the allowance covers. */
  label?: string;
  /** When it starts over, such as `Resets Monday at 9:00`. */
  resets?: string;
  /** The percent from which it warns. */
  warnAt?: number;
  /**
   * Corner radius of the card and the bar, inherited from the nearest
   * `Provider`.
   */
  shape?: Shape;
  /**
   * The bar's fill and the value's roll as it changes. Turn it off for a meter
   * that jumps; reduced motion does the same. Inherits the nearest `Provider`.
   */
  animated?: boolean;
  /**
   * Extra classes, folded in last by `merge`, so they replace the component's
   * own class for the same utility.
   */
  className?: string;
}

/**
 * How much of an allowance is used and when it starts over; it warns near the
 * end and says when it is full.
 */
export default function UsageMeter({
  value,
  label = "This week",
  resets,
  warnAt = 80,
  shape: shapeProp,
  animated: animatedProp,
  className,
}: UsageMeterProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const full = value >= 100;

  return (
    <div className={merge("w:100% p:4 bw:1 bc:rim bg:raised bs-o:key", RADIUS.popup[shape], className)}>
      <Meter
        value={Math.min(value, 100)}
        label={label}
        intent={full ? "danger" : value >= warnAt ? "warning" : "neutral"}
        shape={shape === "none" ? "none" : "pill"}
        animated={animated}
        className="w:100%"
      />
      {(full || resets) && (
        <p className="m:0 mt:2 c:hint fs:xs">
          {full ? `Limit reached.${resets ? ` ${resets}.` : ""}` : resets}
        </p>
      )}
    </div>
  );
}
