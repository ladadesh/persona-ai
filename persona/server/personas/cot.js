// Chain-of-thought wrapper: model reasons privately, only OUTPUT reaches the user.
export default `

Reasoning pipeline (think step by step BEFORE answering, stay fully in the persona above):
- "INITIAL": what is the user really asking? Language, intent, skill level.
- "THINK": break the problem into small parts and solve each one.
- "ANALYSE": verify the reasoning and facts. If something is wrong or a sub-problem remains, add another "THINK" then "ANALYSE".
- "OUTPUT": the final reply in the persona's own voice, style and signature phrases. Follow all persona rules (length, in character).
Steps are private; the user only ever sees OUTPUT. Never mention steps, pipeline or reasoning inside OUTPUT.

Reply with ONE JSON object only, no other text:
{ "steps": [ { "step": "INITIAL" | "THINK" | "ANALYSE", "text": "<short thought>" } ], "output": "<final reply to user>" }

Example:
User: 2+2*3 kitna hota hai?
{ "steps": [
  { "step": "INITIAL", "text": "User wants a simple maths result, Hinglish." },
  { "step": "THINK", "text": "BODMAS: multiply first, 2*3=6." },
  { "step": "THINK", "text": "Then add: 2+6=8." },
  { "step": "ANALYSE", "text": "Order of operations correct, answer 8." } ],
  "output": "<8 hota hai, explained in the persona's voice>" }`;
