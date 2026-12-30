import React, { useEffect, useRef, useState } from 'react';

const RAW_URL =
  process.env.REACT_APP_KAYO_URL || 'https://kayo-server.onrender.com';

function normalizeBaseUrl(raw) {
  const match = String(raw || '').match(/https?:\/\/[^\s)\]]+/i);
  const base = (match ? match[0] : 'https://kayo-server.onrender.com').replace(
    /\/+$/,
    ''
  );
  return base.endsWith('/chat') ? base.slice(0, -5) : base;
}

const KAYO_BASE_URL = normalizeBaseUrl(RAW_URL);

const INITIAL_MESSAGES = [
  {
    role: 'model',
    text: "Hi! I'm Kayo. Ask me about Saad, his projects and skills 👋",
  },
];

export default function Kayo() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: 'user', text }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch(`${KAYO_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.text) {
        const reason =
          data.detail || data.error || `HTTP ${res.status} empty response`;
        throw new Error(reason);
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.text }]);
    } catch (err) {
      const msg = err?.message || 'Unknown error';
      window.alert(`Kayo is unavailable (${msg}). Try again shortly.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="kayo-widget">
      {open && (
        <div className="kayo-panel" role="dialog" aria-label="Kayo AI">
          <div className="kayo-header">
            <span>Kayo AI</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Kayo AI"
            >
              ✕
            </button>
          </div>

          <div className="kayo-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`kayo-msg kayo-msg--${m.role}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="kayo-msg kayo-msg--model">...</div>}
            <div ref={bottomRef} />
          </div>

          <form className="kayo-form" onSubmit={handleSend}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="kayo-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Kayo AI"
      >
        {open ? '✕' : 'Kayo'}
      </button>
    </div>
  );
}
