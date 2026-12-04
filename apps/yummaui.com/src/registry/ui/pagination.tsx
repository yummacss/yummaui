"use client";

import { Button } from "@base-ui/react/button";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useState } from "react";
import { merge } from "yummacss/merge";
import { FOCUS, RADIUS, Roll, type Shape, useAnimated, useIndicator, useShape } from "./style";

export interface PaginationProps {
  /** How many pages there are. */
  total: number;
  /**
   * The current page, counting from 1. Controlled; pair with `onPageChange`.
   */
  page?: number;
  /** The page it starts on when uncontrolled. */
  defaultPage?: number;
  /** Called with the new page whenever it changes. */
  onPageChange?: (page: number) => void;
  /** Pages shown on each side of the current one before a gap. */
  siblings?: number;
  /** What the button before the pages says. */
  previousLabel?: string;
  /** What the button after the pages says. */
  nextLabel?: string;
  /** What the landmark is called for screen readers. */
  ariaLabel?: string;
  /** Corner radius of the buttons. Inherits the nearest `Provider`. */
  shape?: Shape;
  /**
   * Slides the current page's key to the next. Turn it off for one that jumps,
   * or when the user has asked for reduced motion. Inherits the nearest
   * `Provider`.
   */
  animated?: boolean;
  /**
   * The focus outline. `true` draws it, `false` removes it along with the
   * danger, error and success tints that ride with it, and a string of Yumma
   * CSS utilities restyles it on every focusable part of the component, which
   * is more than `className` reaches. Removing it outright and putting nothing
   * back fails WCAG 2.4.7.
   */
  focus?: boolean | string;
  /**
   * Extra classes. `merge` folds them in last, so one here replaces the
   * component's own class for the same utility.
   */
  className?: string;
}

/** The pages to show: numbers, and `null` where a run is left out. */
function pagesOf(page: number, total: number, siblings: number) {
  const shown = new Set([1, total]);
  for (let at = page - siblings; at <= page + siblings; at++)
    if (at >= 1 && at <= total) shown.add(at);
  const sorted = [...shown].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((at, index) => {
    const before = sorted[index - 1];
    if (before !== undefined && at - before === 2) out.push(at - 1);
    else if (before !== undefined && at - before > 2) out.push(null);
    out.push(at);
  });
  return out;
}

/**
 * Previous and Next keys around the page numbers, folding to "Page 3 of 10" on
 * a phone.
 */
export default function Pagination({
  total,
  page: controlled,
  defaultPage = 1,
  onPageChange,
  siblings = 1,
  previousLabel = "Previous",
  nextLabel = "Next",
  ariaLabel = "Pagination",
  shape: shapeProp,
  animated: animatedProp,
  focus = true,
  className,
}: PaginationProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";
  const indicator = useIndicator<HTMLUListElement>();
  const [own, setOwn] = useState(defaultPage);
  const page = Math.min(Math.max(controlled ?? own, 1), Math.max(total, 1));
  const go = (next: number) => {
    if (controlled === undefined) setOwn(next);
    onPageChange?.(next);
  };

  const key = (off: boolean) =>
    merge(
      outline,
      "d:if ai:c jc:c g:1 h:9 min-w:9 px:2 @sm:px:3 bw:1 bg:raised bs-o:key bc:rim c:label fs:sm fw:500 us:none",
      off ? "o:50 c:na" : "c:p h:bg:well",
      RADIUS.control[shape],
    );
  const number = (current: boolean) =>
    merge(
      outline,
      "p:r zi:10 d:if ai:c jc:c h:9 min-w:9 px:2 bw:0 fs:sm fw:500 fvn:tn us:none c:p",
      current ? "bg:transparent c:on-fill" : "bg:transparent c:hint h:c:label h:bg:well",
      RADIUS.control[shape],
    );

  return (
    <nav aria-label={ariaLabel} className={merge("d:f ai:c g:2", className)}>
      <Button
        className={key(page <= 1)}
        disabled={page <= 1}
        onClick={() => go(page - 1)}
        aria-label={previousLabel}
      >
        <IconChevronLeft aria-hidden className="w:4 h:4" />
        <span aria-hidden className="d:none @sm:d:i">
          {previousLabel}
        </span>
      </Button>
      <ul ref={indicator.ref} className="p:r d:none @sm:d:f ai:c g:1 m:0 p:0 lst:none">
        <li
          aria-hidden
          style={indicator.style}
          className={merge(
            "p:a l:0 t:0 zi:0 bg:fill bs-o:key-fill",
            RADIUS.control[shape],
            animated && indicator.ready && "tp:a tdu:250 ttf:out-quart @prm:tp:none",
          )}
        />
        {pagesOf(page, total, siblings).map((at, index) => (
          // keyed by place, so a slot rolls from one number to the next as the window moves
          // biome-ignore lint/suspicious/noArrayIndexKey: the slots are positional
          <li key={index}>
            {at === null ? (
              <span aria-hidden className="d:if ai:c jc:c h:9 min-w:9 c:hint fs:sm">
                …
              </span>
            ) : (
              <Button
                className={number(at === page)}
                aria-current={at === page ? "page" : undefined}
                data-pressed={at === page ? "" : undefined}
                aria-label={`Page ${at}`}
                onClick={() => go(at)}
              >
                <Roll value={at} text={String(at)} still={!animated} />
              </Button>
            )}
          </li>
        ))}
      </ul>
      <span aria-live="polite" className="@sm:d:none c:hint fs:sm fvn:tn">
        Page {page} of {total}
      </span>
      <Button
        className={key(page >= total)}
        disabled={page >= total}
        onClick={() => go(page + 1)}
        aria-label={nextLabel}
      >
        <span aria-hidden className="d:none @sm:d:i">
          {nextLabel}
        </span>
        <IconChevronRight aria-hidden className="w:4 h:4" />
      </Button>
    </nav>
  );
}
