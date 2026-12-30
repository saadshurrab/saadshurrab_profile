const http = require('http');
const about = require('./about.json');

const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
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
  res.setHeader('Access-Control-Allow-Origin', ORIGIN);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');

  const send = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(obj));
  };

  console.log('REQ:', req.method, req.url);

  if (req.method === 'OPTIONS') return send(204, {});
  if (req.method === 'GET' && req.url === '/') return send(200, { ok: true });
  if (req.method !== 'POST' || req.url !== '/chat') {
    return send(404, { error: 'bad_route', method: req.method, url: req.url });
  }
  if (!KEY) return send(500, { error: 'missing_key' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0];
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

      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: SYS }] }, contents }),
        signal: AbortSignal.timeout(30000),
      });

      const j = await r.json();
      const text = j.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('');
      if (!r.ok || !text) {
        console.error('Gemini error:', r.status, j.error?.message || 'empty');
        return send(502, { error: 'ai' });
      }
      send(200, { text });
    } catch (e) {
      console.error('Server error:', e.message);
      send(500, { error: 'server' });
    }
  });
}).listen(process.env.PORT || 3001);
```[cite: 5, 7]

بعد ما تستبدله وتعيد تشغيل `kayo-server` على Render، ابعث `hi` من الموقع، وإذا رجع `404` رح يبيّن في `Network → Response` شو الـ `method` والـ `url` اللي وصلوا فعلاً[cite: 7, 10].
