import type { ChartEngine } from "../core/ChartEngine";

/**
 * Keeps the configured right padding useful at every zoom level.
 *
 * A fixed padding larger than the visible capacity can place the latest bar
 * outside the viewport. Limit it to roughly one quarter of the visible bars.
 */
export function _effectiveRightPadBars(
  engine: ChartEngine,
  capacity: number,
): number {
  const maxVisiblePadding = Math.floor(Math.max(0, capacity - 1) * 0.25);
  return Math.min(engine.rightPadBars, maxVisiblePadding);
}
