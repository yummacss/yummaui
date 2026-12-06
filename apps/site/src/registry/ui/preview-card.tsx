"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import { merge } from "stylecent/merge";
import { asTrigger, FOCUS, RADIUS, type Shape, useAnimated, useShape } from "./style";

const ARROW_PLACEMENT: Record<string, CSSProperties> = {
  top: { bottom: -6, rotate: "180deg" },
  bottom: { top: -6 },
  left: { right: -9, rotate: "90deg" },
  right: { left: -9, rotate: "-90deg" },
  "inline-start": { right: -9, rotate: "90deg" },
  "inline-end": { left: -9, rotate: "-90deg" },
};

const ARROW_HEIGHT = 6;

export interface PreviewCardProps {
  /**
   * Where the popup is rendered: `document.body` unless you pass an element,
   * such as one inside a frame or with its own stacking context.
   */
  container?: HTMLElement | null;
  /**
   * A pointer notched into the card's edge, aimed back at the trigger. It
   * re-aims itself when the card flips to fit.
   */
  arrow?: boolean;
  /** The inline content that opens the card on hover or focus. */
  trigger?: ReactNode;
  /**
   * Your own element as the trigger, such as a link, an avatar or a picture, in
   * place of the default one. It takes the trigger's behavior and none of its
   * look; the focus outline and `className` merge onto its classes. An element
   * that cannot take focus, like an `<img>`, needs `tabIndex={0}`.
   */
  render?: ReactElement<{ className?: string }>;
  /** The card's contents. */
  children: ReactNode;
  /**
   * Starting state when you are not controlling it. Pair `open` with
   * `onOpenChange` instead if you are.
   */
  defaultOpen?: boolean;
  /** Controlled state. */
  open?: boolean;
  /** Called with the new state; required when controlled. */
  onOpenChange?: (open: boolean) => void;
  /** Corner radius on the card, inherited from the nearest `Provider`. */
  shape?: Shape;
  /**
   * The card's fade in/out. Turn it off for an instant appearance, or when the
   * user has asked for reduced motion. Inherits the nearest `Provider`.
   */
  animated?: boolean;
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

/** A hover-triggered card, in three shapes. */
export default function PreviewCardBase({
  arrow = true,
  trigger,
  render,
  children,
  defaultOpen,
  open,
  onOpenChange,
  shape: shapeProp,
  animated: animatedProp,
  className,
  focus = true,
  container,
}: PreviewCardProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const popupClasses = [
    "d:f fd:c g:3 w:64 p:3 bg:raised bc:line bw:1 c:label fs:sm bs-o:pop",
    RADIUS.popup[shape],
    arrow ? "p:r" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";

  return (
    <PreviewCard.Root
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
    >
      {render ? (
        <PreviewCard.Trigger render={asTrigger(render, outline, className)} />
      ) : (
        <PreviewCard.Trigger
          className={(state) =>
            merge(
              outline,
              "c:fill c:p fw:500 td:none h:td:u",
              state.open ? "td:u" : "",
              className,
            )
          }
        >
          {trigger}
        </PreviewCard.Trigger>
      )}

      <PreviewCard.Portal container={container}>
        <PreviewCard.Positioner sideOffset={8 + (arrow ? ARROW_HEIGHT : 0)}>
          <PreviewCard.Popup
            className={`${popupClasses} ${animated ? "tor:var(--transform-origin) tp:ot tdu:200 ttf:out-quart opening:o:0 wc:s opening:s:97 closing:o:0 closing:s:97 closing:tdu:100 closing:ttf:eo @prm:tp:none" : ""}`}
          >
            {arrow && (
              <PreviewCard.Arrow
                className="d:f"
                style={(state) => ARROW_PLACEMENT[state.side]}
              >
                <svg viewBox="0 0 10 5" width="12" height="6">
                  <title>Arrow</title>
                  <path
                    d="M0 5 L5 0 L10 5"
                    strokeWidth="1"
                    className="f:raised s:line"
                  />
                </svg>
              </PreviewCard.Arrow>
            )}
            {children}
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
