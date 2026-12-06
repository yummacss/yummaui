"use client";

import type { ReactNode } from "react";
import { merge } from "stylecent/merge";
import Button from "./button";
import { useShape, type Shape } from "./style";

type IconVariant = "accent" | "neutral";
const ICON_VARIANTS: Record<IconVariant, string> = {
  accent: "c:label",
  neutral: "c:hint",
};

export interface EmptyStateProps {
  /** The glyph in the badge. No badge renders without one. */
  icon?: ReactNode;
  /**
   * `accent` for an invitation to act, `neutral` for a plain absence: nothing
   * found, nothing to do.
   */
  iconVariant?: IconVariant;
  /** The heading. */
  title: string;
  /** A line under the title. */
  description?: string;
  /** Corner radius of the buttons, inherited from the nearest `Provider`. */
  shape?: Shape;
  /** The filled button. Omit it for a state with nothing to do. */
  primaryLabel?: string;
  /** A glyph before the primary label. */
  primaryIcon?: ReactNode;
  /** Called when the primary button is pressed. */
  onPrimary?: () => void;
  /** The outlined button beside the primary one. */
  secondaryLabel?: string;
  /** A glyph before the secondary action's label. */
  secondaryIcon?: ReactNode;
  /** Called when the secondary button is pressed. */
  onSecondary?: () => void;
  /**
   * Extra classes, folded in last by `merge`, so they replace the component's
   * own class for the same utility.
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
 * A placeholder for an empty list, with an optional badge icon and up to two
 * actions.
 */
export default function EmptyStateBase({
  icon,
  iconVariant = "accent",
  title,
  description,
  primaryLabel,
  primaryIcon,
  secondaryIcon,
  onPrimary,
  secondaryLabel,
  onSecondary,
  shape: shapeProp,
  className,
  focus = true,
}: EmptyStateProps) {
  const shape = useShape(shapeProp);
  const hasActions = Boolean(primaryLabel || secondaryLabel);

  const gap = icon || hasActions ? "g:4" : "g:1";

  const rootClasses = merge("d:f fd:c ai:c jc:c p:8", gap, className);

  const badgeClasses = [
    "d:f ai:c jc:c",
    ICON_VARIANTS[iconVariant],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      {icon && <div className={badgeClasses}>{icon}</div>}

      <div className="d:f fd:c ai:c g:1 ta:c">
        <span className="c:label fs:md fw:500">{title}</span>
        {description && <span className="c:hint fs:sm">{description}</span>}
      </div>

      {hasActions && (
        <div className="d:f g:3">
          {secondaryLabel && (
            <Button
              variant="secondary"
              icon={secondaryIcon}
              shape={shape}
              focus={focus}
              onClick={onSecondary}
            >
              {secondaryLabel}
            </Button>
          )}
          {primaryLabel && (
            <Button
              icon={primaryIcon}
              shape={shape}
              focus={focus}
              onClick={onPrimary}
            >
              {primaryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
