# Agent rules — baseten-homepage

## Tool calling (local Ollama models)
- Finish the reasoning block **before** emitting a tool call. Never place a
  tool call inside your thinking.
- After reasoning, call the tool directly. Do not describe the call in prose
  and then stop.
- One tool call per step; wait for the result.
- Keep `create_file` / `edit_file` payloads under ~60 lines. For longer files,
  write the first section, then append the rest in follow-up calls. Large
  single-string arguments break Ollama's local tool-call parser.

## Visible progress
- Before a tool call, write one short sentence about what you are doing
  ("Reading app/layout.tsx."). It streams to the user immediately.
- Keep reasoning under ~120 words, then act.

## Answers
- Never end a turn with only a thinking block. End with a tool call or an
  answer.
- If you already have enough context, answer instead of calling another tool.

## Project facts
- Next.js (App Router) + React 19 + TypeScript + Tailwind CSS.
- Effects live in `components/fx` (Lottie, PixelBeam, RevealBlocks, GridLines).
- Analytics via PostHog (`components/providers`).
- Fonts: Chivo Mono (display/mono) and Inter Tight (body).
