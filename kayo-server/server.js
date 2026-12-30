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

  if (req.method === 'OPTIONS') return send(204, {});
  if (req.method === 'GET' && req.url === '/') return send(200, { ok: true });
  if (req.method !== 'POST' || req.url !== '/chat') return send(404, { error: 'not_found' });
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

---

## 2. `src/Kayo.js`

```jsx
import React, { useEffect, useRef, useState } from 'react';

const API = process.env.REACT_APP_KAYO_URL?.replace(/\/+$/, '');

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
    setMsgs(next);
    setText('');
    setBusy(true);
    try {
      const r = await fetch(`${API}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      if (!j.text) throw new Error('empty');
      setMsgs([...next, { role: 'model', text: j.text }]);
    } catch {
      setMsgs(msgs);
      setText(q);
      alert(ar ? 'كايو مش متاح حالياً، جرّب بعد شوي.' : 'Kayo is unavailable, try again shortly.');
    }
    setBusy(false);
  }

  return (
    <div dir={ar ? 'rtl' : 'ltr'} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[min(22rem,calc(100vw-2rem))] h-[min(28rem,70vh)] flex flex-col rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-cyan-500/20">
          <div className="px-4 py-3 border-b border-slate-800 font-mono font-bold text-cyan-400">{ar ? 'كايو AI' : 'Kayo AI'}</div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            <p className="bg-slate-800 rounded-xl p-2">{ar ? 'أهلاً! أنا كايو، اسألني عن سعد ومشاريعه ومهاراته 👋' : "Hi! I'm Kayo. Ask me about Saad, his projects and skills 👋"}</p>
            {msgs.map((m, i) => (
              <p key={i} dir="auto" className={`rounded-xl p-2 whitespace-pre-wrap break-words ${m.role === 'user' ? 'bg-cyan-500 text-slate-950 ms-8' : 'bg-slate-800 me-8'}`}>{m.text}</p>
            ))}
            {busy && <p className="text-slate-400">...</p>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 p-3 border-t border-slate-800">
            <input value={text} onChange={e => setText(e.target.value)} maxLength={1000} dir="auto" placeholder={ar ? 'اكتب سؤالك...' : 'Type a question...'} className="flex-1 min-w-0 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-base focus:border-cyan-500 outline-none" />
            <button type="submit" disabled={busy} className="rounded-lg bg-cyan-500 text-slate-950 px-3 font-bold disabled:opacity-50">{ar ? 'إرسال' : 'Send'}</button>
          </form>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-label="Kayo AI" className="h-14 w-14 rounded-full bg-cyan-500 text-slate-950 text-2xl font-bold shadow-lg shadow-cyan-500/40">{open ? '×' : '🤖'}</button>
    </div>
  );
}
```[cite: 9]

---

## 3. `kayo-server/about.json` (كامل مع تعديل `companyPeriod` فقط)

```json
{"nav":{"about":"About","story":"Story","certificates":"Certificates","projects":"Projects","skills":"Skills","contact":"Contact"},"personalData":{"name":"Saad Ahmed Saad Shurrab","age":"22 Years Old","title":"Computer Science Student & Technical Operations Support","bio":"A Computer Science student at Al-Aqsa University. I combine academic passion for software solutions with practical hands-on experience in customer support, administration, and field logistics. Dedicated to efficiency, adaptability, and creating meaningful impact through technology.","location":"Gaza, Al-Rimal, Palestine","email":"s421078601@gmail.com","phone":"+970593612651","whatsapp":"+970593612651","company":"Pure Vision Optical Supplies Co.","role":"Office Assistant & Logistics Representative","companyPeriod":"December 2025 – September 2026","university":"Al-Aqsa University","degree":"B.Sc. Computer Science (In Progress)","cgpa":"86.40%","creditsCompleted":"66 Credit Hours Completed","preUniversityEducation":{"title":"General Secondary Certificate (Tawjihi)","stream":"Scientific Stream","year":"2022","percentage":"78.3%"},"github":"https://github.com/saadshurrab","linkedin":"https://ps.linkedin.com/in/saad-ahmed-shurrab-99099841b","facebook":"https://www.facebook.com/saad.ahmed.shurrab","instagram":"https://www.instagram.com/saad__shurrab/?__pwa=1","twitter":"https://x.com/SaadAhmedS1","readJourney":"Read My Journey","downloadCV":"Download CV","education":"Education","experience":"Professional Experience","workHistory":[{"company":"Open to New Opportunities","role":"Customer Service | Hospitality | Administrative & Tech Support","period":"Present","current":true,"description":"Actively seeking a new role in customer-facing operations, administration, or technical support — ready to bring hands-on field experience, adaptable communication, and a disciplined work ethic to a new team."},{"role":"Office Assistant & Logistics Representative","company":"Pure Vision Optical Supplies Co.","period":"December 2025 – September 2026","current":false,"description":"Handled the daily dispatch of optical equipment and supply orders to clients, kept stock and inventory records updated, and maintained administrative archiving of invoices and delivery paperwork. Coordinated directly with warehouse staff and drivers to track order status, followed up with clients on deliveries and returns, and managed cash and payment records for completed transactions."},{"role":"Bakery Worker","company":"Abu Diya Bakery","period":"1 week","current":false,"description":"A deliberate short-term placement taken on to build endurance and discipline under real workplace pressure — working early shifts on a fast-paced production line, handling dough preparation and packaging near hot ovens, and adapting quickly to physically demanding, high-intensity daily routines."},{"role":"Device Charging Point Operator","company":"Local Device Charging Point","period":"1 year","current":false,"description":"Operated a local charging point providing full battery charging (0–100%) for mobile phones and other electronic devices during the war, at a time of prolonged nationwide power outages. Managed multiple devices simultaneously using alternative power sources, organized customer queues and charging schedules to ensure fair turnaround, handled devices safely and responsibly, and managed daily cash transactions for the service."},{"role":"Fire Suppression Equipment Technician","company":"Al-Ghusein Co. for Monitoring & Fire Extinguishing Systems","period":"1 year (during displacement)","current":false,"description":"First professional role, carried out during displacement. Inspected, refilled, and serviced fire extinguishers and fire suppression equipment, tested devices for proper function and safety compliance, and performed basic maintenance on monitoring and extinguishing systems — building foundational hands-on technical and safety-equipment skills under demanding field conditions."}]},"storyData":{"badge":"A Story of Resilience & Growth","title":"Turning Friction into Systems","subtitle":"How field challenges shaped a developer's perspective on practical problem-solving.","paragraphs":[{"heading":"Facing Challenges and Rebuilding","text":"When difficult circumstances led to the loss of my laptop, my academic and programming journey came to a sudden halt. Refusing to give up, I took to the field as an administrative assistant and delivery representative at Pure Vision Optics Company. Long working hours and daily field effort to secure a new device became a true test of patience and determination to succeed."},{"heading":"Turning Struggles into Technical Vision","text":"While manually tracking orders and operations on paper, I experienced firsthand the inefficiency and delays of traditional systems. This expanded my perspective on programming—it was no longer just about writing code, but a real-world tool to resolve operational bottlenecks. Driven by this realization, I designed an internal management system for the company to eliminate paper logs and fully automate workflow processes."},{"heading":"Code is a Tool; Persistence is the Engine","text":"This field-driven perspective extended into my academic life. Noticing my classmates struggling to keep track of schedules and coursework, I developed a fully automated Telegram bot to assist them and organize their daily routines. The lesson from my journey is that tools and technologies are always available, but the true difference lies in persistence and a deep understanding of people's real-world needs."}]},"certificatesData":{"title":"Certifications & Accreditation","subtitle":"Verified professional training, technical credentials, and academy completion certificates.","clickEnlarge":"Click to enlarge","items":[{"title":"Certificate of Accomplishment – Java (Basic)","issuer":"HackerRank","trainer":"Harishankaran K (CTO, HackerRank)","duration":"Earned on 27 Aug, 2026","description":"Passed HackerRank's standardized Java (Basic) skill assessment, demonstrating solid command of core Java fundamentals — syntax, data types, control flow, and basic object-oriented programming concepts. Certificate ID: 45DC2A6469EF.","badge":"Certified","image":"/hackerrank-java-certificate.jpg"},{"title":"International Computer Driving License (ICDL)","issuer":"Learn More Institute for Training and Development","accreditation":"Canadian Board (Reg No. 56009111acc) & ISO 21001","duration":"20 Training Hours (21/12/2025 – 15/01/2026)","description":"Internationally recognized computer literacy certification covering core modules: word processing, spreadsheets, presentations, databases, IT security, and everyday digital communication and office automation tools.","badge":"Certified","image":"/icdl.jpg"},{"title":"One Million Prompters – Certificate of Completion","issuer":"Dubai Future Foundation & Dubai Centre for Artificial Intelligence","accreditation":"Dubai Universal Blueprint for Artificial Intelligence","description":"Completed the One Million Prompters initiative launched by His Highness Sheikh Hamdan bin Mohammed bin Rashid Al Maktoum, Crown Prince of Dubai — building foundational prompt engineering skills for effectively directing AI systems, as part of a national effort to prepare a future-ready workforce.","badge":"Completed","image":"/prompters-certificate.jpg"},{"title":"AI Design From Scratch 2026 — Claude, ChatGPT & Gemini","issuer":"Forsa Platform (for9a.com)","duration":"Completed 29/08/2026","description":"Comprehensive practical online course on learning design with artificial intelligence from scratch, covering hands-on use of Claude, ChatGPT, and Gemini as AI design tools. Certificate ID: 785891.","badge":"Completed","image":"/forsa-ai-design-certificate.jpg"},{"title":"Change Management Foundations","issuer":"Simplilearn SkillUp","trainer":"Krishna Kumar (CEO, Simplilearn)","duration":"Completed 27th August 2026","description":"Online course covering the core principles of managing organizational change — including planning for change, communicating with stakeholders, and addressing resistance — to support smoother, more effective transitions within a team or organization. Certificate code: 10656746.","badge":"Completed","image":"/change-management-certificate.jpg"},{"title":"Delegation, Coaching and Mentoring Skills","issuer":"Edraak","trainer":"Dr. Suhail Jouaneh","duration":"3 Training & Interactive Hours (Completed 29/8/2026)","description":"Level Completion Certificate on effective delegation as a developmental administrative tool — covering how to delegate tasks in a way that builds team capability, and linking delegation to the fundamentals of guidance and direction needed for successful, effective processes at the institutional level.","badge":"Completed","image":"/delegation-coaching-mentoring-certificate.jpg"},{"title":"Certificate of Attendance – The Bit Course","issuer":"Torino Academy (TA)","trainer":"Shady Said (International Trainer)","type":"Virtual Training","description":"Professional virtual training on foundational business strategy concepts and the fundamentals of network marketing, including basic principles of building and structuring a sales network.","badge":"Attendance","image":"/bit-course.jpg"}]},"projectsData":{"title":"Technical Projects","subtitle":"Systems and software developed from field observations and academic needs.","items":[{"title":"Academic Task & Schedule Telegram Bot","subtitle":"Independent Project (Early 2026)","description":"Designed and implemented a custom Telegram bot to resolve exam schedule tracking, assignment deadline synchronization, and academic notifications for university peers.","highlights":["Built custom command handlers and automated notification logic from scratch using Python","Integrated database management to structure task deadlines across multiple course sections","Created a daily automated utility actively serving peer academic needs"],"tags":["Python","Telegram API","SQL","Automation","Scheduling Logic"],"links":[{"label":"Open in Telegram","url":"https://t.me/alaqsamoodle_bot","type":"telegram"}]},{"title":"Pure Vision Optical Supplies — Internal Management System","subtitle":"Internal Business Platform (2025)","description":"An internal management platform built for Pure Vision Optical Supplies Co. to handle inventory tracking, order processing, and client records for daily company operations — not a public-facing website.","highlights":["Built inventory tracking to replace manual, paper-based stock records","Implemented order management workflows from intake to fulfillment","Structured a client records system for the company's daily operations"],"tags":["React","Node.js","Database","Inventory Management","Internal Tools"],"links":[{"label":"Visit Website","url":"https://pure-vision.onrender.com/","type":"external"}]},{"title":"Optical Center Management System — The Italian Center","subtitle":"Full-Stack Management Platform (2025)","description":"An integrated management system for an optical center handling inventory, orders, clients, appointments, and daily operations with a comprehensive dashboard interface.","highlights":["Built a complete management dashboard for optical center daily operations","Implemented inventory tracking, client management, and appointment scheduling","Designed normalized database schema for efficient data handling"],"tags":["React","Node.js","Database","Full-Stack","Management System"],"links":[{"label":"Visit Website","url":"https://the-italian-center-1.onrender.com/","type":"external"}]}]},"skillsData":{"title":"Core Skills & Capabilities","subtitle":"Technical proficiencies, database systems, and field operations expertise.","languagesTitle":"Languages","categories":[{"category":"Programming & Core CS","items":["C++","Python","Data Structures","Systems Architecture","Problem Solving","Algorithm Fundamentals"]},{"category":"Database Systems","items":["Oracle APEX","SQL / Quick SQL","Relational Database Schema Design","Query Optimization"]},{"category":"Operations & Professional Tools","items":["ICDL Certified","Customer Service & Hospitality","Logistics Operations","Git & GitHub","Microsoft Office","Field Coordination"]}],"languages":[{"name":"Arabic","level":"Native"},{"name":"English","level":"Intermediate / Technical Proficiency"}]},"contactData":{"title":"Get In Touch","subtitle":"Available for phone calls, direct contact, administrative support roles, and software projects.","callDirect":"Direct Call","whatsappText":"WhatsApp","linkedin":"LinkedIn Profile","github":"GitHub Profile","facebook":"Facebook Profile","instagram":"Instagram Profile","twitter":"X (Twitter) Profile"},"notFoundData":{"code":"404","title":"Page Not Found","subtitle":"The page you're looking for doesn't exist or may have been moved.","backHome":"Back to Home"},"meta":{"titleSuffix":"Saad Shurrab","about":{"title":"Saad Shurrab — About","description":"Computer Science student and technical operations assistant."},"story":{"title":"Saad Shurrab — Story","description":"The resilience and systems journey behind Saad Shurrab's technical work."},"certificates":{"title":"Saad Shurrab — Certificates","description":"Verified professional training and technical credentials."},"projects":{"title":"Saad Shurrab — Projects","description":"Systems and software built from field observations and academic needs."},"skills":{"title":"Saad Shurrab — Skills","description":"Programming, database systems, and technical operations expertise."},"contact":{"title":"Saad Shurrab — Contact","description":"Get in touch for academic opportunities and professional collaborations."}}}
```[cite: 5]
