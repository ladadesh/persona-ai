// Add a persona: create ./<name>.js (default-export system prompt) and register it here.
import hitesh from "./hitesh.js";
import piyush from "./piyush.js";
export { default as COT } from "./cot.js";
export const PERSONAS = { hitesh, piyush };
