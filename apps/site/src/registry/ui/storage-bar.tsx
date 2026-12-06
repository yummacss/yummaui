"use client";

import { Meter } from "@base-ui/react/meter";
import { IconCircleDashed } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { useEffect, useState, type CSSProperties } from "react";
import { merge } from "stylecent/merge";
import { RADIUS, type Shape, useAnimated, useShape } from "./style";

// one step of the fill per category, so the accent recolors them; a sixth repeats the last
const TONES = [
  { bar: "bg:fill", ink: "c:fill" },
  { bar: "bg:fill/80", ink: "c:fill/80" },
  { bar: "bg:fill/60", ink: "c:fill/60" },
  { bar: "bg:fill/40", ink: "c:fill/40" },
  { bar: "bg:fill/20", ink: "c:fill/20" },
];

export interface StorageCategory {
  /** Its name in the legend. */
  label: string;
  /** How much it takes, in `unit`. */
  value: number;
  /** A glyph beside its name, tinted with its share's color. */
  icon?: ReactNode;
}

export interface StorageBarProps {
  /**
   * What fills the space, biggest first reads best. Each one's `label` and
   * `value`, plus an optional `icon`. Up to five steps of the fill color.
   */
  categories: StorageCategory[];
  /** The whole space, in `unit`. */
  max: number;
  /** The unit every amount is read in. */
  unit?: string;
  /** The heading over the total, and the meter's accessible name. */
  label?: string;
  /** Names the empty part of the track in the legend. */
  rest?: string;
  /**
   * Corner radius on the card, the track and the icon tiles, inherited from the
   * nearest `Provider`.
   */
  shape?: Shape;
  /**
   * The numbers counting up and the shares growing in when it first shows. Turn
   * it off for a bar that is simply there; reduced motion does the same.
   * Inherits the nearest `Provider`.
   */
  animated?: boolean;
  /**
   * Extra classes, folded in last by `merge`, so they replace the component's
   * own class for the same utility.
   */
  className?: string;
}

function useArrival(animated: boolean): number {
  const [progress, setProgress] = useState(animated ? 0 : 1);

  useEffect(() => {
    const still =
      !animated ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - began) / 1100, 1);
      setProgress(1 - (1 - t) ** 4);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animated]);

  return progress;
}

/**
 * How full a disk is, split by what fills it, with the total counting up and
 * each share growing into the track.
 */
export default function StorageBar({
  categories,
  max,
  unit = "GB",
  label = "Storage",
  rest = "Free",
  shape: shapeProp,
  animated: animatedProp,
  className,
}: StorageBarProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const progress = useArrival(animated);
  const used = categories.reduce((sum, entry) => sum + entry.value, 0);
  const amount = (count: number) => (Math.round(count * 10) / 10).toFixed(1);
  const tone = (index: number) => TONES[Math.min(index, TONES.length - 1)];

  return (
    <Meter.Root
      value={used}
      max={max}
      getAriaValueText={() => `${amount(used)} of ${amount(max)} ${unit} used`}
      className={merge(
        "d:f fd:c g:4 w:80 max-w:100% p:5 bg:raised bs-o:key c:label fvn:tn bw:1 bc:rim",
        RADIUS.popup[shape],
        className,
      )}
    >
      <div className="d:f fd:c g:1">
        <Meter.Label className="c:hint fs:xs fw:500 ls:2 tt:u">
          {label}
        </Meter.Label>
        <div className="d:f ai:b g:2">
          <span className="fs:3xl fw:600 lh:1">{amount(used * progress)}</span>
          <span className="c:hint fs:sm">
            of {amount(max)} {unit} used
          </span>
        </div>
      </div>

      <Meter.Track
        className={merge(
          "d:f g:px h:3 o:h bg:line bc:rim bw:1 bs-o:sunk",
          RADIUS.track[shape],
        )}
      >
        {categories.map((entry, index) => (
          <span
            key={entry.label}
            className={`d:b w:var(--part) h:100% ${tone(index).bar}`}
            style={{ "--part": `${(entry.value / max) * 100 * progress}%` } as CSSProperties}
          />
        ))}
      </Meter.Track>

      <div className="d:f fd:c g:2">
        {categories.map((entry, index) => (
          <div key={entry.label} className="d:f ai:c g:3 fs:sm">
            <span
              aria-hidden
              className={merge(
                "d:f ai:c jc:c fs:0 w:4 h:4",
                RADIUS.item[shape],
                tone(index).ink,
              )}
            >
              {entry.icon ?? (
                <span className={`w:2 h:2 br:9999 ${tone(index).bar}`} />
              )}
            </span>
            <span className="f:1">{entry.label}</span>
            <span className="c:hint">
              {amount(entry.value * progress)} {unit}
            </span>
          </div>
        ))}
        <div className="d:f ai:c g:3 fs:sm">
          <span
            aria-hidden
            className={merge(
              "d:f ai:c jc:c fs:0 w:4 h:4",
              RADIUS.item[shape],
            )}
          >
            <IconCircleDashed className="w:4 h:4 c:hint" />
          </span>
          <span className="f:1 c:hint">{rest}</span>
          <span className="c:hint">
            {amount(Math.max(max - used, 0))} {unit}
          </span>
        </div>
      </div>
    </Meter.Root>
  );
}
