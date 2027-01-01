import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2, Database, Cpu, Terminal, Mail, Phone, MessageCircle, MapPin, CheckCircle2, Github, Linkedin, Facebook, Instagram, Twitter, Briefcase, Building2, GraduationCap, Award, Globe, Sparkles, Flame, BadgeCheck, Maximize2, X, Languages, Download, Send, ExternalLink, Menu, User, Sun, ArrowRight
} from 'lucide-react';
import { content } from './data';
import Kayo from './Kayo';

const pageVariants = {
  initial: { opacity: 0, y: 15, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] } },
  exit: { opacity: 0, y: -15, scale: 0.99, transition: { duration: 0.2, ease: 'easeInOut' } }
};

// --- About Page ---
function AboutPage({ t, lang }) {
  const p = t.personalData;
  
  const cvPath = lang === 'ar' ? '/cv-ar.pdf' : '/cv-en.pdf';
  const cvFileName = lang === 'ar' ? 'Saad_Shurrab_CV_AR.pdf' : 'Saad_Shurrab_CV_EN.pdf';

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8 pt-2">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center py-4">
        <div className="order-2 lg:order-1 space-y-6 min-w-0">
          <p className="inline-block px-4 py-2 rounded-full border border-sky-500/40 bg-slate-900 text-sm text-slate-100 glow-soft">✨ {p.title}</p>
          <h1 className="text-4xl sm:text-[2.6rem] font-bold leading-tight text-slate-100">
            {p.name.split(' ').slice(0, 2).join(' ')} <span className="text-cyan-400 glow-text">{p.name.split(' ').slice(2).join(' ')}</span>
          </h1>
          <p className="text-base leading-loose text-slate-300">{p.bio}</p>
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800"><MapPin className="w-4 h-4 text-cyan-400" />{p.location}</span>
            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800"><User className="w-4 h-4 text-cyan-400" />{p.age}</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/story" className="px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-300 to-cyan-500 text-slate-950 font-semibold glow-gold inline-flex items-center gap-2">
              <Flame className="w-4 h-4" /> {p.readJourney}
            </Link>
            <a href={cvPath} download={cvFileName} className="px-7 py-3 rounded-xl bg-slate-900 border border-slate-600 text-slate-100 font-semibold glow-soft hover:border-sky-400 inline-flex items-center gap-2">
              <Download className="w-4 h-4" /> {p.downloadCV}
            </a>
          </div>
          <dl className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
            {[
              [p.cgpa, lang === 'ar' ? 'المعدل التراكمي' : 'Cumulative GPA', 'border-t-cyan-400 edge-gold'],
              [t.certificatesData.items.length, lang === 'ar' ? 'الشهادات' : 'Certificates', 'border-t-sky-400 edge-blue'],
              [t.projectsData.items.length, lang === 'ar' ? 'مشاريع تقنية' : 'Technical Projects', 'border-t-cyan-400 edge-gold'],
            ].map(([value, label, edge]) => (
              <div key={label} className={`flex flex-col-reverse justify-end p-3 sm:p-4 rounded-2xl bg-slate-900 border border-slate-800 border-t-2 ${edge}`}>
                <dt className="text-xs sm:text-sm text-slate-400">{label}</dt>
                <dd className="text-xl sm:text-3xl font-bold text-cyan-400">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 lg:order-2 relative w-full max-w-sm mx-auto">
          <div className="p-0.5 rounded-[2rem] bg-gradient-to-br from-sky-400 via-slate-700 to-cyan-400 glow-frame">
            <div className="p-2.5 rounded-[1.9rem] bg-slate-950">
              <img src="/profile.jpg" alt={p.name} className="w-full aspect-[4/5] object-cover object-top rounded-3xl" />
            </div>
          </div>
          <span aria-hidden="true" className="hidden sm:block absolute -left-6 top-1/2 bottom-24 w-6 border-l border-t rounded-tl-xl border-sky-400/70"><i className="absolute -left-1 top-0 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_12px_4px_rgba(56,189,248,0.8)]" /></span>
          <span aria-hidden="true" className="hidden sm:block absolute -right-5 top-40 h-32 w-5 border-r border-b rounded-br-xl border-cyan-400/70"><i className="absolute -right-1 bottom-6 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_4px_rgba(246,190,90,0.8)]" /></span>
          <pre aria-hidden="true" dir="ltr" className="hidden sm:block absolute top-12 -right-8 p-3 rounded-xl bg-slate-900/80 backdrop-blur border border-slate-700 glow-soft text-[10px] leading-4 text-sky-400">{`def solve(task):\n    plan = analyze(task)\n    for step in plan:\n        build(step)\n    return "done"`}</pre>
          <div dir="ltr" className="absolute bottom-8 -left-3 sm:-left-10 grid grid-cols-2 gap-2 p-3 rounded-xl glow-soft bg-slate-900/90 backdrop-blur border border-slate-700 text-xs text-slate-200">
            {['React', 'Python', 'Linux', 'DevOps'].map(tag => <span key={tag} className="px-3 py-1 rounded-full bg-slate-800 text-center">{tag}</span>)}
          </div>
        </div>
      </div>

      {/* Education */}
      <div className="pt-6 border-t border-slate-800/80 space-y-4">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100">{p.education}</h2>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <h3 className="font-bold text-slate-100 text-base">{p.degree}</h3>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 px-2.5 py-1 rounded-md w-fit">
              {p.university}
            </span>
          </div>
          <p className="text-xs font-mono text-slate-300">CGPA: <span className="text-cyan-400 font-bold">{p.cgpa}</span></p>
          <p className="text-xs text-slate-400">{p.creditsCompleted}</p>
        </div>

        {p.preUniversityEducation && (
          <div className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/60 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="font-bold text-slate-200 text-sm">{p.preUniversityEducation.title}</h3>
              <span className="text-xs font-mono text-slate-400 bg-slate-800/60 border border-slate-700/60 px-2.5 py-1 rounded-md w-fit">
                {p.preUniversityEducation.year}
              </span>
            </div>
            <p className="text-xs font-mono text-slate-400">
              {p.preUniversityEducation.stream} — {p.preUniversityEducation.percentage}
            </p>
          </div>
        )}
      </div>

      {/* Experience Timeline */}
      <div className="pt-6 border-t border-slate-800/80 space-y-4">
        <div className="flex items-center gap-3">
          <Briefcase className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100">{p.experience}</h2>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">{p.expDesc}</p>

        <div className="relative space-y-4 ps-6 border-s-2 border-slate-800">
          {(p.workHistory || []).map((job, jIdx) => (
            <div key={jIdx} className="relative">
              <span className={`absolute -start-[1.72rem] top-5 w-3 h-3 rounded-full border-2 ${
                job.current ? 'bg-cyan-400 border-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'bg-slate-700 border-slate-600'
              }`} />
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-5 h-5 text-cyan-400 shrink-0" />
                    <h3 className="font-bold text-slate-100 text-base">{job.company}</h3>
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-md w-fit border ${
                    job.current
                      ? 'text-cyan-400 bg-cyan-950/80 border-cyan-800/50'
                      : 'text-slate-400 bg-slate-800/60 border-slate-700/60'
                  }`}>
                    {job.period}
                  </span>
                </div>
                {job.role && <p className="text-xs font-mono text-cyan-300 font-semibold">{job.role}</p>}
                <p className="text-xs text-slate-400 leading-relaxed">
                  {job.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// --- Story Page ---
function StoryPage({ t }) {
  const s = t.storyData;
  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <div className="space-y-2 border-b border-slate-800/80 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5" /> {s.badge}
        </div>
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          <Globe className="w-7 h-7 text-cyan-400" /> {s.title}
        </h2>
        <p className="text-slate-400 text-sm">{s.subtitle}</p>
      </div>

      <div className="space-y-6">
        {s.paragraphs.map((p, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-3 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 rtl:left-auto rtl:right-0 w-1 h-full bg-cyan-500 group-hover:bg-cyan-400 transition-colors" />
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">0{idx + 1}.</span> {p.heading}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed pl-2 rtl:pl-0 rtl:pr-2 whitespace-pre-line">
              {p.text}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

// --- Certificates Page ---
function CertificatesPage({ t, lang }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const c = t.certificatesData;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <div className="space-y-2 border-b border-slate-800/80 pb-4">
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          <Award className="w-7 h-7 text-cyan-400" /> {c.title}
        </h2>
        <p className="text-slate-400 text-sm">{c.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {c.items.map((cert, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col justify-between p-6 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-4 hover:border-cyan-500/40 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <BadgeCheck className="w-6 h-6 text-cyan-400 shrink-0" />
                  <h3 className="text-base font-bold text-slate-100 leading-snug">{cert.title}</h3>
                </div>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 px-2.5 py-1 rounded-md shrink-0">
                  {cert.badge}
                </span>
              </div>

              {cert.image && (
                <div 
                  onClick={() => setSelectedImage(cert.image)}
                  className="relative group cursor-pointer overflow-hidden rounded-lg border border-slate-800 hover:border-cyan-500/50 transition-colors my-3"
                >
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-cyan-400 text-xs font-mono">
                    <Maximize2 className="w-4 h-4" /> {c.clickEnlarge}
                  </div>
                </div>
              )}

              <div className="space-y-1 text-xs font-mono text-slate-300">
                <p><strong className="text-slate-200">{lang === 'ar' ? 'الجهة المصدرة:' : 'Issuer:'}</strong> {cert.issuer}</p>
                {cert.accreditation && <p className="text-cyan-400/90"><strong className="text-slate-200">{lang === 'ar' ? 'الاعتماد:' : 'Accreditation:'}</strong> {cert.accreditation}</p>}
                {cert.type && <p><strong className="text-slate-200">{lang === 'ar' ? 'نوع التدريب:' : 'Type:'}</strong> {cert.type}</p>}
                {cert.duration && <p><strong className="text-slate-200">{lang === 'ar' ? 'المدة:' : 'Duration:'}</strong> {cert.duration}</p>}
                {cert.trainer && <p><strong className="text-slate-200">{lang === 'ar' ? 'المدرب:' : 'Trainer:'}</strong> {cert.trainer}</p>}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed pt-1">{cert.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center cursor-default" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 rtl:right-auto rtl:left-0 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <img 
                src={selectedImage} 
                alt="Certificate Full View" 
                className="max-w-full max-h-[85vh] object-contain rounded-lg border border-slate-800 shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

// --- Projects Page ---
const projectIcons = [Terminal, Building2, Database];

function ProjectsPage({ t }) {
  const pr = t.projectsData;
  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <div className="space-y-2 border-b border-slate-800/80 pb-4">
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          <Code2 className="w-7 h-7 text-cyan-400" /> {pr.title}
        </h2>
        <p className="text-slate-400 text-sm">{pr.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {pr.items.map((project, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2.5">
                {(() => {
                  const ProjectIcon = projectIcons[idx % projectIcons.length];
                  return <ProjectIcon className="w-5 h-5 text-cyan-400 shrink-0" />;
                })()}
                {project.title}
              </h3>
              <span className="text-xs font-mono text-cyan-400">{project.subtitle}</span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

            <ul className="space-y-2 pt-1">
              {project.highlights.map((h, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-800/60 flex flex-wrap gap-1.5">
              {project.tags.map((tag, tIdx) => (
                <span key={tIdx} className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 font-mono text-xs">
                  {tag}
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="pt-4 border-t border-slate-800/60 flex flex-wrap gap-3">
                {project.links.map((link, lIdx) => {
                  const Icon =
                    link.type === 'telegram' ? Send :
                    link.type === 'github' ? Github :
                    ExternalLink;
                  const isPrimary = lIdx === 0;
                  return (
                    <motion.a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                        isPrimary
                          ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                          : 'bg-slate-900 border border-slate-700/60 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </motion.a>
                  );
                })}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

// --- Skills Page ---
function SkillsPage({ t }) {
  const sk = t.skillsData;
  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <div className="space-y-2 border-b border-slate-800/80 pb-4">
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          <Cpu className="w-7 h-7 text-cyan-400" /> {sk.title}
        </h2>
        <p className="text-slate-400 text-sm">{sk.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sk.categories.map((group, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-xl bg-slate-900/30 border border-slate-800/60 space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-800/50 text-cyan-400">
                {idx === 0 ? <Code2 className="w-5 h-5" /> : idx === 1 ? <Database className="w-5 h-5" /> : <Award className="w-5 h-5" />}
              </div>
              <h3 className="font-semibold text-slate-200 text-sm">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, iIdx) => (
                <span key={iIdx} className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/50 text-xs font-mono text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-6 border-t border-slate-800/80 space-y-4">
        <div className="flex items-center gap-3">
          <Globe className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100">{sk.languagesTitle}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sk.languages.map((lang, lIdx) => (
            <div key={lIdx} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-between">
              <span className="font-semibold text-slate-200 text-sm">{lang.name}</span>
              <span className="text-xs font-mono text-cyan-400">{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

// --- Contact Page ---
function ContactPage({ t, lang }) {
  const p = t.personalData;
  const ct = t.contactData;
  const rawPhone = p.phone ? p.phone.replace(/[^0-9+]/g, '') : '';
  const cleanWhatsappPhone = p.phone ? p.phone.replace(/[^0-9]/g, '') : '';
  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(p.email || '')}`;

  return (
    <motion.section variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-8">
      <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950 border border-slate-800 space-y-6 shadow-xl">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-100">{ct.title}</h2>
          <p className="text-slate-400 text-sm">{ct.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-sm">
          {/* Direct Phone Call */}
          {p.phone && (
            <a href={`tel:${rawPhone}`} className="p-5 rounded-lg bg-slate-900/60 border border-cyan-500/30 hover:border-cyan-400 transition-colors flex items-center gap-3 group">
              <Phone className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-sans">{lang === 'ar' ? 'الاتصال المباشر' : 'Direct Call'}</span>
                <span className="text-slate-200 group-hover:text-cyan-400 font-bold text-sm" dir="ltr">{p.phone}</span>
              </div>
            </a>
          )}

          {/* WhatsApp Direct Chat */}
          {p.phone && (
            <a href={`https://wa.me/${cleanWhatsappPhone}`} target="_blank" rel="noopener noreferrer" className="p-5 rounded-lg bg-slate-900/60 border border-emerald-500/30 hover:border-emerald-400 transition-colors flex items-center gap-3 group">
              <MessageCircle className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-sans">{lang === 'ar' ? 'محادثة الواتساب' : 'WhatsApp'}</span>
                <span className="text-slate-200 group-hover:text-emerald-400 font-bold text-sm" dir="ltr">{p.phone}</span>
              </div>
            </a>
          )}

          {/* Email */}
          {p.email && (
            <a href={gmailWebUrl} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group">
              <Mail className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <div className="flex flex-col truncate">
                <span className="text-xs text-slate-400 font-sans">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</span>
                <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm truncate">{p.email}</span>
              </div>
            </a>
          )}

          {/* LinkedIn */}
          {p.linkedin && (
            <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group">
              <Linkedin className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm">{ct.linkedin || 'LinkedIn'}</span>
            </a>
          )}

          {/* GitHub */}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group">
              <Github className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm">{ct.github || 'GitHub'}</span>
            </a>
          )}

          {/* Facebook */}
          {p.facebook && (
            <a href={p.facebook} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group">
              <Facebook className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm">{ct.facebook || 'Facebook'}</span>
            </a>
          )}

          {/* Instagram */}
          {p.instagram && (
            <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group">
              <Instagram className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm">{ct.instagram || 'Instagram'}</span>
            </a>
          )}

          {/* Twitter / X */}
          {p.twitter && (
            <a href={p.twitter} target="_blank" rel="noopener noreferrer" className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors flex items-center gap-3 group font-sans">
              <Twitter className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-slate-300 group-hover:text-cyan-400 transition-colors text-xs sm:text-sm">{ct.twitter || 'Twitter'}</span>
            </a>
          )}
        </div>
      </div>
    </motion.section>
  );
}

// --- 404 Not Found Page ---
function NotFoundPage({ t }) {
  const nf = t.notFoundData;
  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col items-center justify-center text-center gap-6 py-16"
    >
      <div className="p-5 rounded-full bg-cyan-950/60 border border-cyan-800/50">
        <Terminal className="w-10 h-10 text-cyan-400" />
      </div>
      <div className="space-y-2">
        <h1 className="text-6xl font-extrabold tracking-tight text-cyan-400">
          {nf.code}
        </h1>
        <h2 className="text-xl font-bold text-slate-100">{nf.title}</h2>
        <p className="text-sm text-slate-400 max-w-md">{nf.subtitle}</p>
      </div>
      <Link
        to="/"
        className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-colors shadow-lg shadow-cyan-500/20 text-sm inline-flex items-center gap-2"
      >
        {nf.backHome}
      </Link>
    </motion.section>
  );
}

function App() {
  const location = useLocation();
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('preferredLang');
      if (saved === 'en' || saved === 'ar') return saved;
    }
    return 'ar';
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    window.localStorage.setItem('preferredLang', lang);
  }, [lang]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const t = content[lang];

  useEffect(() => {
    const metaByPath = {
      '/': t.meta.about,
      '/story': t.meta.story,
      '/certificates': t.meta.certificates,
      '/projects': t.meta.projects,
      '/skills': t.meta.skills,
      '/contact': t.meta.contact
    };
    const pageMeta = metaByPath[location.pathname];
    if (pageMeta) {
      document.title = pageMeta.title;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', pageMeta.description);
    } else {
      document.title = `404 — ${t.meta.titleSuffix}`;
    }
  }, [location.pathname, t]);

  const navLinks = [
    { name: t.nav.about, path: '/' },
    { name: t.nav.story, path: '/story' },
    { name: t.nav.certificates, path: '/certificates' },
    { name: t.nav.projects, path: '/projects' },
    { name: t.nav.skills, path: '/skills' },
    { name: t.nav.contact, path: '/contact' },
  ];

  return (
    <div className={`min-h-screen text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 flex flex-col justify-between overflow-x-hidden ${lang === 'ar' ? 'ar' : ''}`} dir="ltr">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          
          {/* Prominent Corner Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-3 font-mono group py-1 shrink-0">
            <div className="relative flex items-center justify-center">
              <img 
                src="/logo-glow.svg" 
                alt="Logo" 
                className="w-9 h-9 sm:w-11 sm:h-11 object-contain group-hover:scale-105 transition-transform duration-300" 
              />
            </div>
            <span className="text-lg sm:text-xl font-bold text-slate-100 transition-all duration-300">
              Saad Shurrab<span className="ms-2 align-middle text-xs px-2 py-1 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-500">.dev</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium py-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                      isActive ? 'text-cyan-400 font-semibold' : 'text-slate-300 hover:text-cyan-400'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute inset-x-0 -bottom-2 h-0.5 bg-cyan-500"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              onClick={() => {
                const dark = document.documentElement.classList.toggle('dark');
                try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
              }}
              className="p-2 rounded-md border border-slate-800 text-sm leading-none shrink-0"
              aria-label={lang === 'ar' ? 'تبديل المظهر' : 'Toggle theme'}
            >
              <Sun className="w-4 h-4" />
            </button>

            <button
              onClick={toggleLanguage}
              className="w-24 justify-center px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700/60 text-cyan-400 hover:bg-slate-800 hover:border-cyan-500/50 transition-colors text-xs font-mono flex items-center gap-1.5 shrink-0"
              title="Switch Language"
            >
              <Languages className="w-4 h-4" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            <Link to="/contact" className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl border border-cyan-500 text-cyan-400 text-sm font-semibold glow-soft !shadow-[0_0_20px_rgba(246,190,90,0.55)] hover:bg-cyan-500 hover:text-slate-950 transition-colors shrink-0">
              <span className="w-16 text-center">{lang === 'ar' ? 'وظّفني' : 'Hire Me'}</span> <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-md bg-slate-900 border border-slate-700/60 text-cyan-400 hover:bg-slate-800 hover:border-cyan-500/50 transition-colors shrink-0"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-slate-800/80 bg-slate-950/95"
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-cyan-400 font-semibold bg-cyan-950/60 border border-cyan-800/50'
                          : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-900'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10 my-auto">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<AboutPage t={t} lang={lang} />} />
            <Route path="/story" element={<StoryPage t={t} />} />
            <Route path="/certificates" element={<CertificatesPage t={t} lang={lang} />} />
            <Route path="/projects" element={<ProjectsPage t={t} />} />
            <Route path="/skills" element={<SkillsPage t={t} />} />
            <Route path="/contact" element={<ContactPage t={t} lang={lang} />} />
            <Route path="*" element={<NotFoundPage t={t} />} />
          </Routes>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-800/60 py-6 text-center text-xs font-mono text-slate-500 relative z-10">
        © {new Date().getFullYear()} {t.personalData.name}. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
      </footer>
      <Kayo lang={lang} />
    </div>
  );
}

export default App;
