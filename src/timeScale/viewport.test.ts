import { expect, test } from "vitest";
import type { ChartEngine } from "../core/ChartEngine";
import { _resetViewport } from "./_resetViewport";
import { _scrollToRealTime } from "./_scrollToRealTime";

function createEngine(chartW: number, barWidth: number) {
  const engine = {
    hasData: true,
    data: Array.from({ length: 100 }, (_, time) => ({ time })),
    chartW,
    barWidth,
    rightPadBars: 20,
    viewStart: 0,
    viewEnd: 0,
    dirty: false,
    overlayDirty: false,
    timeAxisDirty: false,
    timeScale: {
      clampView() {
        const capacity = Math.max(1, Math.floor(chartW / barWidth));
        engine.viewStart = Math.max(0, engine.viewStart);
        engine.viewEnd = engine.viewStart + capacity;
      },
      updateScrollThumb() {},
    },
  };
  return engine as unknown as ChartEngine & {
    viewStart: number;
    viewEnd: number;
    data: Array<{ time: number }>;
  };
}

test.each([
  ["scrollToRealTime", _scrollToRealTime],
  ["resetViewport", _resetViewport],
])("%s keeps the latest bar visible when zoomed in", (_name, updateViewport) => {
  const engine = createEngine(80, 20);

  updateViewport(engine);

  expect(engine.viewStart).toBeLessThan(engine.data.length);
  expect(engine.viewEnd).toBeGreaterThan(engine.data.length - 1);
});
