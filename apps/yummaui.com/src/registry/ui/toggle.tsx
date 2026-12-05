"use client";

import { Button } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import type { ComponentProps, ReactNode } from "react";
import { useContext, useState } from "react";
import { merge } from "yummacss/merge";
import { FOCUS, RADIUS, type Shape, Sliding, useAnimated, useShape } from "./style";

type Size = "sm" | "md";

const SIZES: Record<Size, string> = {
  sm: "w:9 h:9",
  md: "w:12 h:12",
};

// a labelled toggle fits its text, so only the height is fixed
const LABELLED: Record<Size, string> = {
  sm: "h:8 px:2 g:1 fs:xs fw:500",
  md: "h:9 px:3 g:2 fs:sm fw:500",
};

const DISABLED = "bw:1 bc:line bg:well c:hint o:60";

// pressed sinks in: the one place an inset shadow belongs
const PRESSED = "bg:well bc:rim c:check bs-o:sunk";
const UNPRESSED =
  "bg:raised bs-o:key bc:rim c:label h:bg:well";

// in a group, picking one of several: the selected tab's raised chip on the track
const GROUP_PRESSED =
  "bg:raised bs-o:key bc:rim c:label";
const GROUP_UNPRESSED = "bg:transparent bc:transparent c:hint h:c:label";

// the group slides one key under the pressed toggle, so the toggle draws none
const SLID_PRESSED = "p:r zi:10 bg:transparent bc:transparent c:label";
const SLID_UNPRESSED = "p:r zi:10 bg:transparent bc:transparent c:hint h:c:label";

export interface ToggleProps
  extends Omit<ComponentProps<"button">, "className" | "value">,
    Pick<ComponentProps<typeof Toggle>, "value"> {
  /** Shown while not pressed. */
  icon?: ReactNode;

  /** Shown while pressed. */
  pressedIcon?: ReactNode;
  /** Text after the icon. */
  label?: string;
  /** The accessible name when there is no `label`. */
  ariaLabel?: string;
  /** Starting state when you are not controlling it. */
  defaultPressed?: boolean;
  /** Controlled state. */
  pressed?: boolean;
  /** Called with the new state. */
  onPressedChange?: (pressed: boolean) => void;
  /** Corner radius. */
  shape?: Shape;
  /** The button's footprint. */
  size?: Size;

  /** Blocks the press and marks the control. */
  disabled?: boolean;
  /** The press-scale animation. */
  animated?: boolean;
  /** Extra classes, merged last so they win. */
  className?: string;
  /** The focus outline: on, off or restyled with Yumma CSS utilities. */
  focus?: boolean | string;
}

function Pop({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <span
      key={on ? "on" : "off"}
      className={
        on ? "d:f tp:t tdu:250 ttf:out-back @st:s:80 @prm:tp:none" : "d:f"
      }
    >
      {children}
    </span>
  );
}

/**
 * A two-state icon button, in three shapes, with an optional press animation.
 */
export default function ToggleBase({
  icon,
  label,
  ariaLabel,
  pressedIcon,
  defaultPressed,
  pressed: controlledPressed,
  onPressedChange,
  shape: shapeProp,
  size = "md",
  disabled = false,
  animated: animatedProp,
  className,
  focus = true,
  value,
  ...props
}: ToggleProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";

  const grouped = value !== undefined;
  const slid = useContext(Sliding) && grouped;
  const [internalPressed, setInternalPressed] = useState(
    defaultPressed ?? false,
  );
  const pressed = controlledPressed ?? internalPressed;

  const handlePressedChange = (next: boolean) => {
    setInternalPressed(next);
    onPressedChange?.(next);
  };

  const pressedProps = grouped
    ? {}
    : { pressed, onPressedChange: handlePressedChange, defaultPressed };

  return (
    <Toggle
      value={value}
      disabled={disabled}
      {...pressedProps}
      className={(state) =>
        merge(
          outline,
          "d:f ai:c jc:c us:none",
          disabled ? "c:na" : "c:p",
          label ? LABELLED[size] : SIZES[size],
          grouped ? RADIUS.bar[shape] : RADIUS.control[shape],
          disabled
            ? DISABLED
            : `bw:1 ${
                slid
                  ? state.pressed
                    ? SLID_PRESSED
                    : SLID_UNPRESSED
                  : grouped
                  ? state.pressed
                    ? GROUP_PRESSED
                    : GROUP_UNPRESSED
                  : state.pressed
                    ? PRESSED
                    : UNPRESSED
              }`,
          className,
        ) +
        (animated && !disabled
          ? " tp:t tdu:200 ttf:eo a:s:98 wc:s @prm:tp:none @prm:a:s:100"
          : "")
      }
      render={(renderProps, state) => (
        <Button {...(renderProps as ComponentProps<"button">)}>
          {animated ? (
            <Pop on={state.pressed}>
              {(state.pressed && pressedIcon) || icon}
            </Pop>
          ) : (
            (state.pressed && pressedIcon) || icon
          )}
          {label}
        </Button>
      )}
      aria-label={ariaLabel}
      {...props}
    />
  );
}
