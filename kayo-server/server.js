const http = require('http');
const about = require('./about.json');

const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const ORIGIN = process.env.ALLOWED_ORIGIN || 'https://saadshurrab-profile.onrender.com';

const SYS = `You are Kayo (كايو), the assistant on Saad Shurrab's portfolio website.
Reply in the visitor's language; in Arabic use a friendly, clear Palestinian dialect.
Introduce Saad using only the data below. If something is not there, say you don't know and point to the Contact page. Never invent facts or make promises for him.
You may also answer general questions briefly.
DATA: ${JSON.stringify(about)}`;

const hits = new Map();
let day = '', total = 0;

function limited(ip) {
  const now = Date.now(), d = new Date().toDateString();
  if (d !== day) { day = d; total = 0; hits.clear(); }
  const list = (hits.get(ip) || []).filter(t => now - t < 60000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8 || ++total > 300;
}

http.createServer((req, res) => {
  const reqOrigin = req.headers.origin;
  const allowOrigin = reqOrigin === ORIGIN ? reqOrigin : ORIGIN;

  res.setHeader('Access-Control-Allow-Origin', allowOrigin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(obj));
  };

  const path = (req.url || '/').split('?')[0];
  console.log('REQ:', req.method, path);

  if (req.method === 'OPTIONS') return send(204, {});
  if (req.method === 'GET' && (path === '/' || path === '/health')) {
    return send(200, { ok: true, hasKey: Boolean(KEY), model: MODEL });
  }
  if (req.method !== 'POST' || path !== '/chat') {
    return send(404, { error: 'bad_route', method: req.method, path });
  }
  if (!KEY) return send(500, { error: 'missing_key' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
  if (limited(ip)) return send(429, { error: 'limit' });

  let body = '';
  req.on('data', c => {
    body += c;
    if (body.length > 20000) req.destroy();
  });

  req.on('end', async () => {
    try {
      const parsed = JSON.parse(body || '{}');
      const rawMsgs = Array.isArray(parsed.messages) ? parsed.messages : [];
      const contents = rawMsgs.slice(-10).map(m => ({
        role: m.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(m.text ?? '').slice(0, 1000) }],
      }));

      if (!contents.length) return send(400, { error: 'empty_messages' });

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`;
      const r = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': KEY,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYS }] },
          contents,
        }),
        signal: AbortSignal.timeout(30000),
      });

      const j = await r.json().catch(() => ({}));
      const text = j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';

      if (!r.ok || !text) {
        const reason = j.error?.message || 'empty_response';
        console.error('Gemini error:', r.status, reason);
        return send(502, {
          error: 'ai',
          status: r.status,
          detail: reason.slice(0, 180),
        });
      }

      return send(200, { text });
    } catch (e) {
      console.error('Server error:', e.message);
      return send(500, { error: 'server', detail: String(e.message || '').slice(0, 180) });
    }
  });
}).listen(process.env.PORT || 3001);
