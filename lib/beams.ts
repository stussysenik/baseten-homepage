/**
 * Pixel-beam strip layout. Column widths were sampled from the reference
 * page (computed `grid-template-columns` at 1440px) and are expressed as
 * fractions so the strip scales with the viewport exactly like the original.
 */
export const BEAM_ROWS_A: number[][] = [
  [198, 593, 395],
  [198, 790, 198],
  [99, 99, 658, 132, 20, 66, 112],
  [99, 99, 112, 20, 99, 329, 99, 99, 20, 211],
  [280, 148, 329, 99, 217, 112],
];

export const BEAM_ROWS_B: number[][] = [
  [198, 790, 198],
  [99, 99, 658, 132, 20, 66, 112],
  [99, 99, 112, 20, 99, 329, 99, 99, 20, 211],
  [280, 148, 329, 99, 217, 112],
  [198, 593, 395],
];

export const BEAM_ROWS_C: number[][] = [
  [99, 99, 658, 132, 20, 66, 112],
  [99, 99, 112, 20, 99, 329, 99, 99, 20, 211],
  [280, 148, 329, 99, 217, 112],
];

/** Idle + accent fills sampled from the live beam (`animated-block` cells). */
export const BEAM_IDLE_COLORS = ["#FFFFFF", "#F5F8F4", "#E1EADD", "#F0F5EE", "#FFFFFF"];
export const BEAM_ACCENT_COLORS = ["#19E76E", "#00B86B", "#FFA9FD", "#CDDCC7"];
