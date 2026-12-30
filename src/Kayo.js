import React, { useEffect, useRef, useState } from 'react';

const API = process.env.REACT_APP_KAYO_URL;

export default function Kayo({ lang }) {
  const ar = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [msgs, open]);
  if (!API) return null;

  async function send(e) {
    e.preventDefault();
    const q = text.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: 'user', text: q }];
    setMsgs(next); setText(''); setBusy(true);
    try {
      const r = await fetch(`${API}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next }) });
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      setMsgs([...next, { role: 'model', text: j.text }]);
    } catch {
      setMsgs(msgs); setText(q);
      alert(ar ? 'ظƒط§ظٹظˆ ظ…ط´ ظ…طھط§ط­ ط­ط§ظ„ظٹط§ظ‹طŒ ط¬ط±ظ‘ط¨ ط¨ط¹ط¯ ط´ظˆظٹ.' : 'Kayo is unavailable, try again shortly.');
    }
    setBusy(false);
  }

  return (
    <div dir={ar ? 'rtl' : 'ltr'} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[min(22rem,calc(100vw-2rem))] h-[min(28rem,70vh)] flex flex-col rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-cyan-500/20">
          <div className="px-4 py-3 border-b border-slate-800 font-mono font-bold text-cyan-400">{ar ? 'ظƒط§ظٹظˆ AI' : 'Kayo AI'}</div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            <p className="bg-slate-800 rounded-xl p-2">{ar ? 'ط£ظ‡ظ„ط§ظ‹! ط£ظ†ط§ ظƒط§ظٹظˆطŒ ط§ط³ط£ظ„ظ†ظٹ ط¹ظ† ط³ط¹ط¯ ظˆظ…ط´ط§ط±ظٹط¹ظ‡ ظˆظ…ظ‡ط§ط±ط§طھظ‡ ًں‘‹' : "Hi! I'm Kayo. Ask me about Saad, his projects and skills ًں‘‹"}</p>
            {msgs.map((m, i) => (
              <p key={i} dir="auto" className={`rounded-xl p-2 whitespace-pre-wrap break-words ${m.role === 'user' ? 'bg-cyan-500 text-slate-950 ms-8' : 'bg-slate-800 me-8'}`}>{m.text}</p>
            ))}
            {busy && <p className="text-slate-400">...</p>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 p-3 border-t border-slate-800">
            <input value={text} onChange={e => setText(e.target.value)} maxLength={1000} dir="auto" placeholder={ar ? 'ط§ظƒطھط¨ ط³ط¤ط§ظ„ظƒ...' : 'Type a question...'} className="flex-1 min-w-0 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-base focus:border-cyan-500 outline-none" />
            <button disabled={busy} className="rounded-lg bg-cyan-500 text-slate-950 px-3 font-bold disabled:opacity-50">{ar ? 'ط¥ط±ط³ط§ظ„' : 'Send'}</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Kayo AI" className="h-14 w-14 rounded-full bg-cyan-500 text-slate-950 text-2xl font-bold shadow-lg shadow-cyan-500/40">{open ? 'أ—' : 'ًں¤–'}</button>
    </div>
  );
}
