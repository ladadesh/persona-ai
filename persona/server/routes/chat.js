import { Router } from "express";
import { OpenAI } from "openai";
import { PERSONAS, COT } from "../personas/index.js";

const client = new OpenAI(); // reads OPENAI_API_KEY from env
const MAX_TURNS = 12; // last N messages sent to the LLM
const router = Router();

router.post("/", async (req, res) => {
  try {
    const { persona, messages } = req.body;
    if (!PERSONAS[persona] || !Array.isArray(messages)) throw new Error("bad request");
    // persona prompt is re-sent every call so it never scrolls out of the trimmed window
    const history = messages.slice(-MAX_TURNS).map(({ role, content }) => ({ role, content: String(content) }));
    const r = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: PERSONAS[persona] + COT }, ...history],
    });
    const { steps, output } = JSON.parse(r.choices[0].message.content);
    console.log(persona, "steps", steps);
    res.json({ reply: output });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
