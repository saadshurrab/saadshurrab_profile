import React, { useEffect, useRef, useState } from 'react';
import { content } from './data';

const API = (process.env.REACT_APP_KAYO_URL || '').replace(/\/$/, '');

// رد احتياطي من بيانات الموقع نفسها عندما يتعذر الوصول إلى الذكاء الاصطناعي
function localAnswer(q, lang) {
  const t = content[lang] || content.en;
  const ar = lang === 'ar';
  const p = t.personalData;
  const has = re => re.test(q.toLowerCase());
  if (has(/skill|مهار|لغات برمج|تقني/)) return t.skillsData.categories.map(c => `${c.category}: ${c.items.join(', ')}`).join('\n');
  if (has(/project|مشروع|مشاريع/)) return t.projectsData.items.map(i => `• ${i.title}`).join('\n');
  if (has(/certif|course|شهاد|دور[ةا]/)) return t.certificatesData.items.map(i => `• ${i.title}`).join('\n');
  if (has(/experience|work|job|خبر|عمل|شغل|وظيف/)) return p.workHistory.map(w => `• ${w.role} — ${w.company} (${w.period})`).join('\n');
  if (has(/stud|university|gpa|educat|جامع|دراس|معدل|تخصص/)) return `${p.degree}\n${p.university}\n${p.cgpa}`;
  if (has(/contact|email|phone|whats|hire|تواصل|ايميل|إيميل|رقم|واتس/)) return `${p.email}\n${p.whatsapp}\n${p.linkedin}`;
  return ar ? 'المساعد الذكي مش متاح هلقيت. بقدر أجاوبك عن مهارات سعد، مشاريعه، شهاداته، خبرته، دراسته أو طرق التواصل.'
    : "The AI is unavailable right now. I can still tell you about Saad's skills, projects, certificates, experience, studies or contact details.";
}

export default function Kayo({ lang }) {
  const ar = lang === 'ar';
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  const input = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [msgs, busy, open]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    if (API) fetch(`${API}/health`).catch(() => {}); // إيقاظ الخادم المجاني مبكراً
    const esc = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  async function ask(raw) {
    const q = raw.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: 'user', text: q }];
    setMsgs(next); setText(''); setBusy(true);
    let answer, local = false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 70000);
    try {
      if (!API) throw new Error('no_api');
      const r = await fetch(`${API}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-10) }), signal: ctrl.signal });
      if (!r.ok) throw new Error(r.status);
      answer = (await r.json()).text;
      if (!answer) throw new Error('empty');
    } catch {
      answer = localAnswer(q, lang); local = true;
    }
    clearTimeout(timer);
    setMsgs([...next, { role: 'model', text: answer, local }]);
    setBusy(false);
  }

  const chips = ar ? ['شو مهارات سعد؟', 'احكيلي عن مشاريعه', 'كيف أتواصل معه؟'] : ["What are Saad's skills?", 'Show me his projects', 'How can I contact him?'];

  return (
    <div dir={ar ? 'rtl' : 'ltr'} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Kayo AI" className="w-[min(23rem,calc(100vw-2rem))] h-[min(32rem,70vh)] flex flex-col rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl">
          <div className="px-4 py-3 border-b border-slate-800 flex justify-between items-center">
            <span className="font-bold text-cyan-400">{ar ? 'كايو AI' : 'Kayo AI'}</span>
            {msgs.length > 0 && <button type="button" disabled={busy} onClick={() => setMsgs([])} className="text-xs text-slate-400 hover:text-cyan-400">{ar ? 'محادثة جديدة' : 'New chat'}</button>}
          </div>
          <div aria-live="polite" className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            <p className="bg-slate-800 rounded-xl p-2">{ar ? 'أهلاً! أنا كايو، اسألني عن سعد ومشاريعه ومهاراته 👋' : "Hi! I'm Kayo. Ask me about Saad, his projects and skills 👋"}</p>
            {msgs.length === 0 && chips.map(c => (
              <button key={c} type="button" onClick={() => ask(c)} className="block rounded-full border border-slate-700 px-3 py-1.5 hover:border-cyan-500">{c}</button>
            ))}
            {msgs.map((m, i) => (
              <div key={i} dir="auto" className={`rounded-xl p-2 whitespace-pre-wrap break-words ${m.role === 'user' ? 'bg-cyan-500 text-slate-950 ms-8' : 'bg-slate-800 me-8'}`}>
                {m.text}
                {m.local && <span className="block mt-1 text-xs text-slate-400">{ar ? 'رد من بيانات الموقع' : 'Answered from site data'}</span>}
              </div>
            ))}
            {busy && <p className="text-slate-400 animate-pulse">{ar ? 'كايو بيكتب… أول رد ممكن يتأخر شوي' : 'Kayo is typing… the first reply may take a moment'}</p>}
            <div ref={end} />
          </div>
          <form onSubmit={e => { e.preventDefault(); ask(text); }} className="flex gap-2 p-3 border-t border-slate-800">
            <input ref={input} value={text} onChange={e => setText(e.target.value)} maxLength={1000} dir="auto" aria-label={ar ? 'سؤالك' : 'Your question'} placeholder={ar ? 'اكتب سؤالك...' : 'Type a question...'} className="flex-1 min-w-0 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-base focus:border-cyan-500 outline-none" />
            <button disabled={busy || !text.trim()} className="rounded-lg bg-cyan-500 text-slate-950 px-3 font-bold disabled:opacity-50">{ar ? 'إرسال' : 'Send'}</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Kayo AI" className="h-14 w-14 rounded-full bg-cyan-500 text-slate-950 text-2xl font-bold shadow-lg shadow-cyan-500/40">{open ? '×' : '🤖'}</button>
    </div>
  );
}
