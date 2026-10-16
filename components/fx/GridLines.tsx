import styles from "./GridLines.module.css";

export type Edge = "top" | "right" | "bottom" | "left";

const POSITION: Record<Edge, string> = {
  top: "top-0",
  right: "right-0",
  bottom: "bottom-0",
  left: "left-0",
};

type GridLinesProps = {
  edges: Edge[];
  color?: string;
  background?: string;
  dashSize?: string;
  delayStep?: number;
  delay?: number;
  duration?: number;
  width?: number;
  className?: string;
};

/**
 * The dashed 1px grid lines that frame every Baseten section. Inline CSS
 * variables mirror the reference markup exactly (`--color:#d9d9d9` etc.),
 * and the `:before` sweep replicates the reveal animation.
 */
export function GridLines({
  edges,
  color = "#d9d9d9",
  background = "#fff",
  dashSize = "50%",
  delay = 0.1,
  delayStep = 0.25,
  duration = 2,
  width = 8,
  className = "",
}: GridLinesProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none px-4 ${className}`}
    >
      <div className="relative w-full h-full">
        {edges.map((edge, i) => {
          const vertical = edge === "left" || edge === "right";
          return (
            <div
              key={edge}
              aria-hidden="true"
              className={[
                styles.line,
                vertical ? styles.vertical : styles.horizontal,
                styles.revealed,
                POSITION[edge],
              ].join(" ")}
              style={
                {
                  "--background": background,
                  "--color": color,
                  "--dash-size": dashSize,
                  "--delay": `${delay + i * delayStep}s`,
                  "--duration": `${duration}s`,
                  "--height": "1px",
                  "--width": `${width}px`,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>
    </div>
  );
}
