import { PixelBeam } from "@/components/fx/PixelBeam";

const BEAM_DIVIDER_ROWS = [
  [198, 593, 395],
  [99, 99, 658, 132, 20, 66, 112],
  [280, 148, 329, 99, 217, 112],
];

export function BeamDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-[0.5rem] overflow-hidden ${className}`}>
      <div className="grid-layout max-w-none px-0 h-full">
        <PixelBeam rows={BEAM_DIVIDER_ROWS} className="h-full" />
      </div>
    </div>
  );
}
