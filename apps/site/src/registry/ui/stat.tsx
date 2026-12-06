"use client";

import { IconArrowDownRight, IconArrowUpRight } from "@tabler/icons-react";
import { merge } from "stylecent/merge";
import Sparkline from "./sparkline";
import { RADIUS, Roll, type Shape, useAnimated, useShape } from "./style";

type Intent = "positive" | "negative" | "neutral";

// the number inside a formatted value, which sets which way it rolls
const amount = (text: string) => Number.parseFloat(text.replace(/[^\d.-]/g, "")) || 0;

const INTENTS: Record<Intent, string> = {
  positive: "c:green-7",
  negative: "c:red-6",
  neutral: "c:hint",
};

export interface StatProps {
  /** What the number counts. */
  label: string;
  /** The number, already formatted, such as `$58,210`. */
  value: string;
  /** The change, already formatted, such as `12.4%`. */
  change?: string;
  /** Which way the change went, which picks its arrow. */
  direction?: "up" | "down";
  /**
   * Whether the change is good news: `positive` reads green, `negative` red. A
   * rise in churn is `negative` though it goes up.
   */
  intent?: Intent;
  /** A trend line under the number, oldest value first. */
  trend?: number[];
  /** Corner radius of the card, inherited from the nearest `Provider`. */
  shape?: Shape;
  /**
   * Rolls the value and the change when they change, only the digits that
   * differ moving. Reduced motion changes them at once. Inherits the nearest
   * `Provider`.
   */
  animated?: boolean;
  /**
   * Extra classes, folded in last by `merge`, so they replace the component's
   * own class for the same utility.
   */
  className?: string;
}

/**
 * A labeled number in a raised card, with its change and an optional trend
 * line.
 */
export default function Stat({
  label,
  value,
  change,
  direction = "up",
  intent = "neutral",
  trend,
  shape: shapeProp,
  animated: animatedProp,
  className,
}: StatProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const Arrow = direction === "up" ? IconArrowUpRight : IconArrowDownRight;

  return (
    <div
      className={merge(
        "d:f fd:c g:2 p:4 bw:1 bc:rim bg:raised bs-o:key c:label",
        RADIUS.popup[shape],
        className,
      )}
    >
      <span className="c:hint fs:sm">{label}</span>
      <span className="p:r fs:3xl fw:600 fvn:tn">
        <span className="p:a w:px h:px o:h ws:nw">{value}</span>
        <Roll value={amount(value)} text={value} still={!animated} />
      </span>
      {change && (
        <span className={merge("d:f ai:c g:1 fs:sm fw:500 fvn:tn", INTENTS[intent])}>
          <Arrow aria-hidden className="w:4 h:4" />
          <span className="p:r">
            <span className="p:a w:px h:px o:h ws:nw">
              {direction === "up" ? "Up " : "Down "}
              {change}
            </span>
            <Roll value={amount(change)} text={change} still={!animated} />
          </span>
        </span>
      )}
      {trend && trend.length > 1 && (
        <Sparkline values={trend} ariaLabel={`${label} trend`} height={32} className="mt:1" />
      )}
    </div>
  );
}
