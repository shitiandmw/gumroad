import * as React from "react";

const Y_OFFSET = 16;

const useChartTooltip = () => {
  const [tooltipState, setTooltipState] = React.useState<{ x: number; y: number; index: number } | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const hideTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const dots: SVGCircleElement[] = [];

  const clearHideTimeout = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  return {
    tooltip: tooltipState
      ? {
          index: tooltipState.index,
          position: {
            left: tooltipState.x,
            top: tooltipState.y - Y_OFFSET,
          },
        }
      : null,

    containerRef,
    dotRef: (element: SVGCircleElement) => dots.push(element),

    events: {
      onMouseMove: (e: { activeTooltipIndex?: number }) => {
        clearHideTimeout();

        if (e.activeTooltipIndex == null) {
          hideTimeoutRef.current = setTimeout(() => setTooltipState(null), 150);
          return;
        }

        const dotRect = dots[e.activeTooltipIndex]?.getBoundingClientRect();
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (!dotRect || !containerRect) {
          setTooltipState(null);
          return;
        }
        const x = dotRect.x - containerRect.x + dotRect.width / 2;
        const y = dotRect.y - containerRect.y + dotRect.height / 2;
        setTooltipState({ x, y, index: e.activeTooltipIndex });
      },
      onMouseLeave: () => {
        clearHideTimeout();
        hideTimeoutRef.current = setTimeout(() => setTooltipState(null), 150);
      },
    },
  };
};

export default useChartTooltip;
