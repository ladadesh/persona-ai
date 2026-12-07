import { useEffect, useRef, useState } from "react";

const PERSONAS = {
  hitesh: { name: "Hitesh Choudhary", tag: "Chai aur Code", initials: "HC", hue: 35,
    greet: "Hanji, swagat hai aapka! Chai pijiye, phir code karte hain ☕",
    chips: ["JavaScript kahan se start karu?", "Job kaise milegi?", "Projects kaunse banau?"] },
  piyush: { name: "Piyush Garg", tag: "Full-stack & GenAI", initials: "PG", hue: 215,
    greet: "Hey everyone, Piyush here! Chalo, let's build something 🚀",
    chips: ["Docker kyun seekhna chahiye?", "System design kaise seekhu?", "Backend roadmap batao"] },
};

const Avatar = ({ p, size = 40 }) => (
  <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.38,
    background: `linear-gradient(135deg,hsl(${p.hue} 90% 60%),hsl(${p.hue + 40} 80% 45%))` }}>{p.initials}</div>
);

export default function App() {
  const [key, setKey] = useState("hitesh");
  const [hist, setHist] = useState({ hitesh: [], piyush: [] });
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const end = useRef();
  const p = PERSONAS[key], msgs = hist[key];
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy, key]);

  const send = async (t) => {
    t = t.trim(); if (!t || busy) return;
    const persona = key, next = [...hist[persona], { role: "user", content: t }];
    setHist(h => ({ ...h, [persona]: next })); setText(""); setBusy(true);
    let reply;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ persona, messages: next }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      reply = { role: "assistant", content: j.reply };
    } catch (e) { reply = { role: "assistant", content: "Error: " + e.message, error: true }; }
    setHist(h => ({ ...h, [persona]: [...h[persona], reply] })); setBusy(false);
  };

  return (
    <div className="app" style={{ "--hue": p.hue }}>
      <aside>
        <h1>Persona<span>Chat</span></h1>
        {Object.entries(PERSONAS).map(([k, v]) => (
          <button key={k} className={"card" + (k === key ? " on" : "")} onClick={() => setKey(k)}>
            <Avatar p={v} size={48} />
            <div><b>{v.name}</b><small>{v.tag}</small></div>
          </button>
        ))}
      </aside>
      <main>
        <header><Avatar p={p} /><div><b>{p.name}</b><small><i className="dot" />online · {p.tag}</small></div></header>
        <div className="log">
          <div className="row bot"><Avatar p={p} size={32} /><div className="bubble">{p.greet}</div></div>
          {!msgs.length && <div className="chips">{p.chips.map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
          {msgs.map((m, i) => (
            <div key={i} className={"row " + (m.role === "user" ? "user" : "bot")}>
              {m.role !== "user" && <Avatar p={p} size={32} />}
              <div className={"bubble" + (m.error ? " err" : "")}>{m.content}</div>
            </div>
          ))}
          {busy && <div className="row bot"><Avatar p={p} size={32} /><div className="bubble typing"><i /><i /><i /></div></div>}
          <div ref={end} />
        </div>
        <form onSubmit={e => { e.preventDefault(); send(text); }}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder={`Message ${p.name}…`} autoFocus />
          <button disabled={busy || !text.trim()} aria-label="Send">➤</button>
        </form>
      </main>
    </div>
  );
}
