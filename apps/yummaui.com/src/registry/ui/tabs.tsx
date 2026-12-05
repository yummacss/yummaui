"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";
import { merge } from "yummacss/merge";
import { FOCUS, RADIUS, Scroll, type Shape, type Size, useAnimated, useShape } from "./style";

type Orientation = "horizontal" | "vertical";
// a panel cannot be a pill; under pill it takes rounded corners

type IconPosition = "leading" | "trailing";

const SIZES: Record<Size, { tab: string; text: string }> = {
  sm: { tab: "py:1 px:2", text: "fs:xs" },
  md: { tab: "py:2 px:3", text: "fs:sm" },
  lg: { tab: "py:3 px:4", text: "fs:md" },
};

export interface TabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  iconOnly?: boolean;
  count?: string | number;
  disabled?: boolean;
  panel?: ReactNode;
}

export interface TabsProps {
  /**
   * Each tab's `value` and `label`, plus optional `icon`, `iconOnly`, `count`,
   * `disabled` and `panel`.
   */
  items: TabItem[];
  /** The tab selected on first render. */
  defaultValue?: string;
  /** Controlled selection. */
  value?: string;
  /** Called with the newly selected tab's `value`. */
  onValueChange?: (value: string) => void;
  /**
   * `vertical` stacks the tabs and sits any panels beside them rather than
   * below.
   */
  orientation?: Orientation;
  /** Tab padding and label size together. */
  size?: Size;
  /** Corner radius on the track and the tabs. */
  shape?: Shape;
  /** Draws each tab's icon. */
  showIcons?: boolean;
  /** Which end of a tab its `icon` sits at. */
  iconPosition?: IconPosition;
  /** The indicator's slide between tabs. */
  animated?: boolean;
  /** Extra classes, merged last so they win. */
  className?: string;
  /** The focus outline: on, off or restyled with Yumma CSS utilities. */
  focus?: boolean | string;
  /**
   * Panels of your own, from Base UI's `Tabs.Panel`, after the list in the same
   * tabs, for panels laid out other than as cards.
   */
  children?: ReactNode;
}

/**
 * A tab list with a sliding indicator, horizontal or vertical, in three sizes
 * and four shapes, with optional icons, counters and panels.
 */
export default function TabsBase({
  items,
  defaultValue,
  value: controlledValue,
  onValueChange,
  orientation = "horizontal",
  size = "md",
  shape: shapeProp,
  showIcons = true,
  iconPosition = "leading",
  animated: animatedProp,
  className,
  focus = true,
  children,
}: TabsProps) {
  const animated = useAnimated(animatedProp);
  const shape = useShape(shapeProp);
  const outline = focus ? merge(FOCUS, focus === true ? "" : focus) : "";

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? controlledValue ?? items[0]?.value,
  );
  const value = controlledValue ?? internalValue;

  const handleValueChange = (next: string) => {
    setInternalValue(next);
    onValueChange?.(next);
  };

  const spec = SIZES[size];
  const isVertical = orientation === "vertical";
  const hasPanels = items.some((item) => item.panel !== undefined);

  const rootClasses = merge(
    isVertical ? "d:f ai:s g:4" : hasPanels ? "w:112 max-w:100%" : "w:fc",
    className,
  );

  const listShape = isVertical && shape === "pill" ? "rounded" : shape;

  const listClasses = merge(
    "d:f p:r bg:well bs-o:sunk",
    isVertical ? "w:fc fd:c" : "w:max",
    RADIUS.bar[listShape],
  );

  const indicatorClasses = merge(
    "p:a l:var(--active-tab-left) t:var(--active-tab-top) w:var(--active-tab-width) h:var(--active-tab-height) zi:0 bg:raised bs-o:key bw:1 bc:rim",
    RADIUS.control[shape],
    animated && "tp:a tdu:300 ttf:out-quart @prm:tp:none",
  );

  const list = (
    <Tabs.List className={listClasses}>
      {items.map((item) => {
        const isSelected = value === item.value;
        const glyph = showIcons ? item.icon : undefined;
        const iconOnly = Boolean(glyph) && item.iconOnly;

        const tabClasses = merge(
          outline,
          "p:r zi:10 fg:1 fs:0 d:f ai:c jc:c bg:transparent us:none",

          item.count !== undefined ? "g:2" : "",
          spec.tab,
          RADIUS.control[shape],
          item.disabled
            ? "c:hint o:60 c:na"
            : isSelected
              ? "c:label"
              : "c:hint h:c:label",
        );

        const labelClasses = ["p:r zi:10 fw:500", spec.text]
          .filter(Boolean)
          .join(" ");

        return (
          <Tabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={tabClasses}
            aria-label={iconOnly ? item.label : undefined}
          >
            {glyph && iconPosition === "leading" && (
              <span className="d:f p:r zi:10">{glyph}</span>
            )}
            {glyph ? (
              // an icon-only tab folds its label away, so the row eases as the indicator slides
              <span
                aria-hidden={iconOnly || undefined}
                className={merge(
                  labelClasses,
                  "d:ib o:h ws:nw",
                  animated ? "tp:a tdu:300 ttf:out-quart @prm:tp:none" : "",
                  iconOnly
                    ? "max-w:0 o:0 m:0"
                    : merge("max-w:64 o:100", iconPosition === "leading" ? "ml:2" : "mr:2"),
                )}
              >
                {item.label}
              </span>
            ) : (
              <span className={labelClasses}>{item.label}</span>
            )}
            {glyph && iconPosition === "trailing" && (
              <span className="d:f p:r zi:10">{glyph}</span>
            )}
            {item.count !== undefined && (
              <span className="d:f p:r zi:10 ai:c jc:c h:5 px:2 br:9999 fs:xs fw:500 fvn:tn bg:fill c:on-fill">
                {item.count}
              </span>
            )}
          </Tabs.Tab>
        );
      })}

      {}
      <Tabs.Indicator
        className={indicatorClasses}
      />
    </Tabs.List>
  );

  return (
    <Tabs.Root
      value={value}
      onValueChange={handleValueChange}
      orientation={orientation}
      className={rootClasses}
    >
      {isVertical ? (
        list
      ) : (
        // a row too wide for its box scrolls; the padding keeps the focus outline clear of the clip
        <Scroll axis="x" className={merge("w:fc max-w:100% m:-1", hasPanels && "mb:2")} viewport="p:1">
          {list}
        </Scroll>
      )}

      {hasPanels &&
        items.map((item) => (
          <Tabs.Panel
            key={item.value}
            value={item.value}
            className={`f:1 p:4 bw:1 bg:raised bc:rim c:hint fs:sm os:none ${RADIUS.popup[shape]}`}
          >
            {item.panel}
          </Tabs.Panel>
        ))}
      {children}
    </Tabs.Root>
  );
}
