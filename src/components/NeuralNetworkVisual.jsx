import { motion, useReducedMotion } from "framer-motion"

const nodes = [
  { cx: 70, cy: 70, r: 7 },
  { cx: 70, cy: 170, r: 7 },
  { cx: 70, cy: 270, r: 7 },
  { cx: 190, cy: 50, r: 8 },
  { cx: 190, cy: 130, r: 9 },
  { cx: 190, cy: 210, r: 9 },
  { cx: 190, cy: 290, r: 8 },
  { cx: 320, cy: 90, r: 8 },
  { cx: 320, cy: 180, r: 10 },
  { cx: 320, cy: 270, r: 8 },
  { cx: 430, cy: 170, r: 12 },
]

const edges = [
  [0, 3],
  [0, 4],
  [1, 4],
  [1, 5],
  [2, 5],
  [2, 6],
  [3, 7],
  [4, 7],
  [4, 8],
  [5, 8],
  [5, 9],
  [6, 9],
  [7, 10],
  [8, 10],
  [9, 10],
]

export function NeuralNetworkVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div className="absolute inset-8 rounded-full bg-electric/10 blur-3xl" />
      <svg
        viewBox="0 0 500 360"
        className="relative h-full w-full"
        role="img"
        aria-label="Abstract neural network visualization"
      >
        <defs>
          <linearGradient id="edge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3b9eff" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8b7cff" />
            <stop offset="100%" stopColor="#3b9eff" />
          </radialGradient>
        </defs>

        {edges.map(([from, to], index) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from].cx}
            y1={nodes[from].cy}
            x2={nodes[to].cx}
            y2={nodes[to].cy}
            stroke="url(#edge)"
            strokeWidth="1.4"
            opacity={reduceMotion ? 0.7 : undefined}
          >
            {!reduceMotion ? (
              <animate
                attributeName="opacity"
                values="0.25;0.9;0.25"
                dur={`${3 + (index % 4)}s`}
                repeatCount="indefinite"
              />
            ) : null}
          </line>
        ))}

        {nodes.map((node, index) => (
          <g key={`${node.cx}-${node.cy}`}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 8}
              fill="none"
              stroke={index === nodes.length - 1 ? "#8b7cff" : "#3b9eff"}
              strokeOpacity="0.25"
            />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="url(#core)" />
          </g>
        ))}
      </svg>

      {!reduceMotion ? (
        <motion.div
          className="absolute inset-[18%] rounded-full border border-cyan/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
      ) : null}
    </div>
  )
}
