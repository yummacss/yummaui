"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Button } from "@base-ui/react/button";
import { IconX } from "@tabler/icons-react";
import type { ReactElement, ReactNode } from "react";
import { useRef, useState } from "react";
import { merge } from "yummacss/merge";
import ButtonBase from "./button";
import { asTrigger, FOCUS, RADIUS, type Shape, type Size, useAnimated, useShape } from "./style";

type Intent = "danger" | "neutral";
type IconPosition = "leading" | "trailing";
const INTENT_BADGE: Record<Intent, string> = {
  danger: "bw:1 bg:red bc:red-9 c:white bs-o:key-fill",
  neutral: "bg:well c:hint",
};

export interface AlertDialogProps {
  /**
   * Where the popup is rendered. Defaults to `document.body`, which is right
   * almost always; pass an element to portal somewhere else, such as inside a
   * frame or a container that owns its own stacking context.
   */
  container?: HTMLElement | null;
  /**
   * The trigger button's label. Leave it out when `open` opens it from code.
   */
  trigger?: ReactNode;
  /**
   * Your own element as the trigger, such as a link, an avatar or a picture, in
   * place of the default one. It takes the trigger's behavior and none of its
   * look; the focus outline and `className` merge onto its classes. An element
   * that cannot take focus, like an `<img>`, needs `tabIndex={0}`.
   */
  render?: ReactElement<{ className?: string }>;
  /**
   * Controlled open state, for opening it from code: a menu item, a keyboard
   * shortcut or a list row. Uncontrolled (the default) if omitted.
   */
  open?: boolean;
  /** Called whenever it opens or closes, controlled or not. */
  onOpenChange?: (open: boolean) => void;
  /** A glyph beside the trigger's label. */
  triggerIcon?: ReactNode;
  /** Which end of the trigger `triggerIcon` sits at. */
  triggerIconPosition?: IconPosition;
  /**
   * The trigger's own color, independent of the dialog's `intent` - a neutral
   * button can still open a destructive dialog.
   */
  triggerIntent?: Intent;
  /** The glyph in the badge above the title. No badge renders without one. */
  icon?: ReactNode;
  /** Colors the badge and the confirm button together. */
  intent?: Intent;
  /** The dialog's heading, wired up by Base UI's own AlertDialog.Title. */
  title: string;
  /** The body text, wired up by Base UI's own AlertDialog.Description. */
  description: string;
  /** The dismissing button's label. */
  cancelLabel?: string;
  /** The confirming button's label. */
  confirmLabel: string;
  /**
   * Called when the confirm button is pressed. The dialog closes either way.
   */
  onConfirm?: () => void;
  /**
   * The X in the corner. The Cancel button remains either way, so turning this
   * off never traps anyone.
   */
  showClose?: boolean;
  /**
   * Padding and text size of the trigger and the popup's buttons, on the same
   * scale as Button, so a dialog matches the buttons beside it.
   */
  size?: Size;
  /**
   * Corner radius on the popup, the badge and the buttons. `square` squares off
   * the badge too. Inherits the nearest `Provider`.
   */
  shape?: Shape;
  /**
   * The backdrop's fade and the popup's scale-in. Turn it off for an instant
   * dialog, or when the user has asked for reduced motion. Inherits the nearest
   * `Provider`.
   */
  animated?: boolean;
  /**
   * Extra classes. `merge` folds them in last, so one here replaces the
   * component's own class for the same utility.
   */
  className?: string;
  /**
   * The focus outline. `true` draws it, `false` removes it along with the
   * danger, error and success tints that ride with it, and a string of Yumma
   * CSS utilities restyles it on every focusable part of the component, which
   * is more than `className` reaches. Removing it outright and putting nothing
   * back fails WCAG 2.4.7.
   */
  focus?: boolean | string;
}

/**
 * A confirmation dialog with a badge, title, description and a cancel/confirm
 * pair, in two intents.
 */
export default function AlertDialogBase({
  trigger,
  render,
  triggerIcon,
  triggerIconPosition = "leading",
  triggerIntent = "danger",
  icon,
  intent = "danger",
  title,
  description,
  cancelLabel = "Cancel",
  confirmLabel,
  onConfirm,
  showClose = true,
  size = "md",
  shape: shapeProp,
  animated: animatedProp,
  className,
  focus = true,
  container,
  open: controlledOpen,
  onOpenChange,
}: AlertDialogProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";

  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const popupRef = useRef<HTMLDivElement>(null);

  const popupClasses = [
    "o:h p:r w:96 max-w:calc(90vw) bg:raised bc:line c:label bw:1 os:none bs-o:pop",
    RADIUS.popup[shape],
  ]
    .filter(Boolean)
    .join(" ");

  const badgeClasses = [
    "d:f ai:c jc:c w:12 h:12",
    INTENT_BADGE[intent],
    RADIUS.control[shape],
  ]
    .filter(Boolean)
    .join(" ");

  const button = (intent: Intent) => (
    <ButtonBase
      variant={intent === "danger" ? "danger" : "secondary"}
      size={size}
      shape={shape}
      focus={focus}
    />
  );

  const popup = (
    <AlertDialog.Portal container={container} keepMounted>
      <AlertDialog.Backdrop
        className={`p:f i:0 min-h:dvh bg:shadow/30 ${
          animated
            ? "tp:o tdu:250 ttf:out-quart opening:o:0 closing:o:0 closing:tdu:150 closing:ttf:eo @prm:tp:none"
            : ""
        }`}
      />
      <AlertDialog.Viewport className="d:f p:f i:0 ai:c jc:c">
        <AlertDialog.Popup
          ref={popupRef}
          initialFocus={(type) => type === "keyboard" || popupRef.current}
          className={`${popupClasses} ${animated ? "tp:ot tdu:250 ttf:out-quart opening:o:0 wc:s opening:s:97 closing:o:0 closing:s:97 closing:tdu:150 closing:ttf:eo @prm:tp:none" : ""}`}
        >
          {showClose && (
            <AlertDialog.Close
              render={
                <Button
                  className={merge(
                    outline,
                    "d:f p:a r:4 t:4 ai:c jc:c w:7 h:7 p:0 bw:1 bg:raised bs-o:key bc:rim c:label h:bg:well",
                    RADIUS.item[shape],
                  )}
                />
              }
              aria-label="Close"
            >
              <IconX aria-hidden className="w:4 h:4" />
            </AlertDialog.Close>
          )}

          <div className="d:f fd:c ai:fs g:2 pt:5 pb:4 px:5">
            {icon && <span className={`mb:2 ${badgeClasses}`}>{icon}</span>}
            <AlertDialog.Title className="m:0 tw:b c:label fs:md fw:500">
              {title}
            </AlertDialog.Title>
            <AlertDialog.Description className="m:0 tw:p c:hint fs:sm lh:4">
              {description}
            </AlertDialog.Description>
          </div>

          <div className="d:f jc:fe g:2 px:5 pb:5">
            <AlertDialog.Close render={button("neutral")}>
              {cancelLabel}
            </AlertDialog.Close>
            <AlertDialog.Close render={button(intent)} onClick={onConfirm}>
              {confirmLabel}
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  );

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      {render ? (
        <AlertDialog.Trigger render={asTrigger(render, outline, className)} />
      ) : trigger !== undefined && (
        <AlertDialog.Trigger
          render={
            <ButtonBase
              variant={triggerIntent === "danger" ? "danger" : "secondary"}
              size={size}
              shape={shape}
              focus={focus}
              icon={triggerIcon}
              iconPosition={triggerIconPosition}
              className={className}
            />
          }
        >
          {trigger}
        </AlertDialog.Trigger>
      )}

      {popup}
    </AlertDialog.Root>
  );
}
