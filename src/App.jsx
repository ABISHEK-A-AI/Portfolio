import React, { useState, useEffect, useRef } from 'react';
import smallpassImg from './assets/smallpass.jpg';

/* ─────────────────────────────────────────────────────────────
   EMAIL CONFIGURATION — EMAILJS SETUP
   ─────────────────────────────────────────────────────────────
   1. Create a free account at https://www.emailjs.com
   2. Add an Email Service (Gmail recommended) → copy Service ID
   3. Create an Email Template → copy Template ID
   4. Go to Account → copy your Public Key

   Then paste the three values below:
   ──────────────────────────────────────────────────────────── */
const EMAILJS_SERVICE_ID = 'service_bjll9rz';
const EMAILJS_TEMPLATE_ID = 'template_wjfsbup';
const EMAILJS_PUBLIC_KEY = 'KDUE1dFphtTVpn5ig';

/* ── Data ── */
const NAV = ['About','Skills','Experience','Projects','Education','Contact'];

const STATS = [
  { v:'2', l:'Internships' },
  { v:'4', l:'Projects' },
  { v:'8.0', l:'CGPA' },
  { v:'3', l:'Certifications' },
];

const SKILLS = {
  'Programming': ['Python', 'SQL'],
  'Data Analysis': ['Data Cleaning', 'Data Manipulation', 'Exploratory Data Analysis (EDA)'],
  'Visualization': ['Power BI', 'DAX', 'Power Query'],
  'Excel': ['Pivot Tables', 'XLOOKUP', 'SUMIFS', 'Data Visualization'],
  'Database': ['MySQL'],
  'Python Libraries': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
};

const SKILL_COLORS = {
  'Programming':'blue',
  'Data Analysis':'violet',
  'Visualization':'teal',
  'Excel':'amber',
  'Database':'rose',
  'Python Libraries':'blue',
};

const EXP = [
  {
    role:'Machine Learning Intern', company:'Vcodez', period:'Sep 2025 – Jan 2026',
    points:[
      'Assisted in collecting, organizing, and preparing datasets for analysis.',
      'Used Pandas and NumPy for basic data cleaning and preprocessing.',
      'Practised handling missing values and duplicate records.',
      'Performed basic exploratory data analysis to understand dataset structure and patterns.',
    ]
  },
  {
    role:'Data Science Intern', company:'Here and Now', period:'Sep 2024 – Oct 2024',
    points:[
      'Engineered automated ETL pipelines to clean 1M+ rows of unstructured data',
      'Optimized SQL queries, reducing data retrieval time by 30%',
      'Built stakeholder dashboards in Matplotlib and Tableau',
      'Improved overall data quality and reporting processes',
    ]
  },
];

const PROJECTS = [
  {
    title:'Retail Sales Performance & Profitability Analysis',
    stack:['Excel','Pivot Tables','XLOOKUP','SUMIFS'],
    desc:'Analyzed revenue trends, product performance, and regional profitability using Excel Pivot Tables, XLOOKUP, and SUMIFS. Developed an interactive dashboard to visualize key sales performance indicators.',
    link:'https://github.com/ABISHEK-A-AI/Retail-Sales-Performance-Analysis-Excel',
    emoji:'📈', grad:'from-blue-500/15 to-indigo-500/15', border:'border-blue-200 dark:border-blue-800',
  },
  {
    title:'Chennai Transport Management Analysis',
    stack:['MySQL','SQL','JOINs','Subqueries'],
    desc:'Analyzed Chennai transport-related data using SQL to extract meaningful insights. Applied JOINs, filtering, aggregation, GROUP BY, and subqueries to analyze transport records and generate reports.',
    link:'https://github.com/ABISHEK-A-AI/Chennai-Transport-Management-Analysis',
    emoji:'🚍', grad:'from-violet-500/15 to-purple-500/15', border:'border-violet-200 dark:border-violet-800',
  },
  {
    title:'Water Tanker Demand Prediction',
    stack:['Python','Pandas','Scikit-learn','Matplotlib'],
    desc:'Built a multi-feature Linear Regression model forecasting daily water tanker demand using temperature, rainfall, population, and prior-day usage; evaluated with MAE and R². Visualized actual vs. predicted demand trends.',
    link:'https://github.com/ABISHEK-A-AI/Water-Tanker-Demand-Prediction-Machine-Learning',
    emoji:'💧', grad:'from-teal-500/15 to-cyan-500/15', border:'border-teal-200 dark:border-teal-800',
  },
  {
    title:'HR & Workforce Intelligence Dashboard',
    stack:['Power BI','DAX','Power Query','MySQL','Excel'],
    desc:'Designed an interactive dashboard tracking attrition, workforce demographics, and HR KPIs with DAX and Power Query. Built drill-through filters for department-level attrition and tenure analysis.',
    link:'https://github.com/ABISHEK-A-AI/HR-dashboard-Analytics',
    emoji:'📊', grad:'from-amber-500/15 to-orange-500/15', border:'border-amber-200 dark:border-amber-800',
  },
];

const CERTS = [
  { name:'Advanced Python with Django', issuer:'FITA Academy', file:'/certificate1.pdf' },
  { name:'Complete Web Development Training Courses', issuer:'Infosys Springboard', file:'/certificate2.pdf' },
];

/* ── Utils ── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── Typewriter ── */
function TW({ texts }) {
  const [idx, setIdx]   = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const fadeOutTimer = setTimeout(() => setFade(false), 2500);
    const nextTextTimer = setTimeout(() => {
      setIdx(i => (i + 1) % texts.length);
      setFade(true);
    }, 3500);
    
    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(nextTextTimer);
    };
  }, [idx, texts.length]);

  return (
    <span className={`transition-opacity duration-1000 ${fade ? 'opacity-100' : 'opacity-0'}`}>
      {texts[idx]}
    </span>
  );
}

/* ── Section Label ── */
function SLabel({ label, title }) {
  return (
    <div className="text-center mb-12">
      <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 rounded-full uppercase tracking-widest mb-3 border border-blue-100 dark:border-blue-900">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{title}</h2>
    </div>
  );
}

/* ── Loader ── */
function Loader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1900); return () => clearTimeout(t); }, [onDone]);
  return (
    <div className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center gap-6">
      <div className="font-mono font-bold text-3xl sm:text-4xl text-white tracking-tight">Abishek A portfolio</div>
      <div className="w-40 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full load-bar" />
      </div>
    </div>
  );
}

/* ── Navbar ── */
function Navbar({ dark, setDark }) {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = id => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior:'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/92 dark:bg-slate-950/92 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div />
        <div className="hidden md:flex items-center gap-1">
          {NAV.map(n => (
            <button key={n} onClick={() => go(n)}
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all">
              {n}
            </button>
          ))}
          <button onClick={() => setDark(d => !d)}
            className="ml-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            aria-label="Toggle dark mode">
            {dark
              ? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
              : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            }
          </button>
        </div>
        <div className="md:hidden flex gap-2">
          <button onClick={() => setDark(d => !d)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" aria-label="Toggle dark mode">
            {dark
              ? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
              : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            }
          </button>
          <button onClick={() => setOpen(o => !o)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {open
              ? <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
              : <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
            }
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1">
          {NAV.map(n => (
            <button key={n} onClick={() => go(n)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all">
              {n}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="float-bg absolute top-1/4 left-1/6 w-[500px] h-[500px] bg-blue-600/5 dark:bg-blue-500/8 rounded-full blur-3xl" />
        <div className="float-bg-2 absolute bottom-1/4 right-1/6 w-[400px] h-[400px] bg-indigo-600/5 dark:bg-indigo-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/3 dark:bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div className="text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 text-green-700 dark:text-green-400 text-xs font-semibold uppercase tracking-wide fade-up" style={{animationDelay:'.1s'}}>
          <span className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
          Open to Opportunities
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 fade-up" style={{animationDelay:'.2s'}}>
          Abishek{' '}
          <span style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text'}}>
            A
          </span>
        </h1>

        <div className="text-2xl sm:text-3xl font-semibold text-slate-600 dark:text-slate-300 h-10 mb-4 fade-up" style={{animationDelay:'.3s'}}>
          <TW texts={['Data Analyst','AI Graduate']} />
        </div>

        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-6 leading-relaxed fade-up" style={{animationDelay:'.4s'}}>
          Turning raw data into meaningful insights through data analysis,
          visualization, and clear reporting.
        </p>

        <div className="flex items-center justify-center md:justify-start gap-1.5 text-sm text-slate-400 dark:text-slate-500 mb-10 fade-up" style={{animationDelay:'.45s'}}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          Chennai, Tamil Nadu, India
        </div>

        <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-12 fade-up" style={{animationDelay:'.5s'}}>
          <a href="mailto:michaelstalin84@gmail.com"
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl shadow-lg shadow-blue-500/25"
            style={{background:'linear-gradient(135deg,#2563eb,#0ea5e9)'}}>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            Get In Touch
          </a>
          {/* 
            RESUME DOWNLOAD: Place your resume PDF named "Abishek_A_Resume.pdf" 
            inside the /public folder, then this button will work automatically.
          */}
          <a id="download-cv" href="/Abishek_A_Resume.pdf" download="Abishek_A_Resume.pdf"
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download CV
          </a>
          <a href="https://github.com/ABISHEK-A-AI" target="_blank" rel="noreferrer"
            className="btn-primary p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://linkedin.com/in/abishek-a-6" target="_blank" rel="noreferrer"
            className="btn-primary p-2.5 rounded-xl text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 fade-up" style={{animationDelay:'.6s'}}>
          {STATS.map((s, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 backdrop-blur-sm shadow-sm">
              <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{s.v}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
          </div>
          <div className="hidden md:flex justify-center items-center fade-up" style={{animationDelay:'.35s'}}>
            <div className="rounded-full p-1.5 border-[3px] border-blue-500/40 shadow-xl shadow-blue-500/20 bg-white/70 dark:bg-slate-800/70">
              <img src={smallpassImg} alt="Abishek A" className="w-44 h-44 lg:w-52 lg:h-52 rounded-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className="reveal py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SLabel label="About" title="Who I Am" />
        <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-8 border border-slate-200 dark:border-slate-700/80 shadow-sm">
          <div className="flex gap-8 items-center">
            <div className="flex-1">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Aspiring Data Analyst and AI & Data Science graduate with a strong foundation in Excel, SQL, Python, and Power BI.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Familiar with data cleaning, exploratory data analysis, and dashboard creation through academic projects and internship learning. Eager to apply analytical skills and grow in an entry-level <strong className="text-slate-800 dark:text-white">Data Analyst</strong> role.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Skills ── */
function Skills() {
  const ref = useReveal();
  const colorMap = {
    blue:   { tag:'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900',   head:'text-blue-600 dark:text-blue-400' },
    violet: { tag:'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-900', head:'text-violet-600 dark:text-violet-400' },
    teal:   { tag:'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-900',   head:'text-teal-600 dark:text-teal-400' },
    amber:  { tag:'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-900', head:'text-amber-600 dark:text-amber-400' },
    rose:   { tag:'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-900',   head:'text-rose-600 dark:text-rose-400' },
  };
  return (
    <section id="skills" ref={ref} className="reveal py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SLabel label="Skills" title="Technical Expertise" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(SKILLS).map(([cat, items]) => {
            const c = colorMap[SKILL_COLORS[cat]];
            return (
              <div key={cat} className="card-hover bg-white dark:bg-slate-800/80 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/80 shadow-sm">
                <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${c.head}`}>{cat}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(s => (
                    <span key={s} className={`px-2.5 py-1 text-xs font-medium rounded-lg border ${c.tag}`}>{s}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Experience ── */
function Experience() {
  const ref = useReveal();
  return (
    <section id="experience" ref={ref} className="reveal py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SLabel label="Experience" title="Work History" />
        <div className="relative">
          <div className="hidden sm:block absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 to-transparent" />
          <div className="space-y-6">
            {EXP.map((e, i) => (
              <div key={i} className="flex gap-6">
                <div className="hidden sm:flex items-start pt-1 flex-col">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 z-10 text-white text-xl">💼</div>
                </div>
                <div className="flex-1 card-hover bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/80 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">{e.role}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm">{e.company} · Chennai</p>
                    </div>
                    <span className="px-3 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-900 whitespace-nowrap">
                      {e.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {e.points.map((p, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Projects ── */
function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" ref={ref} className="reveal py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SLabel label="Projects" title="What I've Built" />
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <div key={i} className={`card-hover bg-gradient-to-br ${p.grad} rounded-2xl p-6 border ${p.border} shadow-sm bg-white dark:bg-slate-800/60`}>
              <div className="text-3xl mb-4">{p.emoji}</div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base leading-snug">{p.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map(s => (
                  <span key={s} className="px-2 py-0.5 text-xs font-medium bg-white/70 dark:bg-slate-700/70 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200 dark:border-slate-600">
                    {s}
                  </span>
                ))}
              </div>
              <a href={p.link} target="_blank" rel="noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all">
                See Work
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://github.com/ABISHEK-A-AI" target="_blank" rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all">
            View all projects on GitHub
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Education ── */
function Education() {
  const ref = useReveal();
  return (
    <section id="education" ref={ref} className="reveal py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SLabel label="Education" title="Academic Background" />

        {/* Education appears first */}
        <div className="rounded-2xl p-5 sm:p-6 text-white shadow-2xl shadow-blue-500/20 mb-10" style={{background:'linear-gradient(135deg,#2563eb,#6366f1)'}}>
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-xl flex-shrink-0">🎓</div>
            <div>
              <h3 className="font-bold text-lg leading-tight">B.Tech Artificial Intelligence & Data Science</h3>
              <p className="text-blue-200 text-sm mt-1">Jeppiaar Institute of Technology</p>
              <p className="text-blue-200 text-xs">Chennai, Tamil Nadu</p>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-white/20 flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">Duration</p>
              <p className="text-white font-bold">2022 – 2026</p>
            </div>
            <div className="text-right">
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">CGPA</p>
              <p className="text-white font-extrabold text-2xl">8.0 <span className="text-base font-normal text-blue-200">/ 10</span></p>
            </div>
          </div>
        </div>

        {/* Certifications appear below education */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-xl">🏆</div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Certifications</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Professional learning and course certificates</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {CERTS.map((c, i) => (
              <div key={i} className="rounded-2xl p-4 sm:p-5 bg-[#fffdf5] text-slate-800 border-[5px] border-double border-amber-500 shadow-lg shadow-amber-900/10">
                <div className="border border-amber-300 p-3 sm:p-4 text-center">
                  <p className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-amber-700">Certificate of Completion</p>
                  <div className="my-3 h-px bg-amber-300" />
                  <p className="text-xs text-slate-600">This certificate is awarded to</p>
                  <p className="text-xl sm:text-2xl font-serif font-bold text-slate-900 my-2">Abishek A</p>
                  <p className="text-xs text-slate-600">for successfully completing</p>
                  <p className="font-bold text-sm sm:text-base mt-2">{c.name}</p>
                  <p className="text-xs text-slate-600 mt-1">{c.issuer}</p>
                  <div className="my-3 h-px bg-amber-300" />
                  <div className="flex justify-center items-center gap-2 text-amber-700 text-xs font-semibold">
                    <span>✦</span><span>Verified Learning Achievement</span><span>✦</span>
                  </div>
                </div>
                <div className="mt-4 rounded-lg overflow-hidden border border-amber-200 bg-white">
                  <iframe src={c.file} title={`${c.name} certificate preview`} className="w-full h-64" />
                </div>
                <a href={c.file} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-sm font-semibold transition-colors">
                  View Full Certificate ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   CONTACT SECTION — FULLY FUNCTIONAL WITH EMAILJS
   ────────────────────────────────────────────────────────────────
   EmailJS sends emails directly from the browser without a backend.
   Free plan: 200 emails/month — perfect for a portfolio site.
   ──────────────────────────────────────────────────────────────── */
function Contact() {
  const ref = useReveal();

  // Form field state
  const [form, setForm] = useState({
    name:    '',
    email:   '',
    subject: '',
    message: '',
  });

  // UI state
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errors, setErrors] = useState({});

  /* ── Validation ── */
  const validate = () => {
    const e = {};
    if (!form.name.trim())                                 e.name    = 'Name is required.';
    if (!form.email.trim())                                e.email   = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.subject.trim())                              e.subject = 'Subject is required.';
    if (!form.message.trim())                              e.message = 'Message is required.';
    else if (form.message.trim().length < 10)              e.message = 'Message must be at least 10 characters.';
    return e;
  };

  /* ── Send via EmailJS REST API ──
     We call the EmailJS REST endpoint directly so we don't need
     to install/import their SDK — works perfectly with CRA.

     Your EmailJS template should have these variables:
       {{from_name}}    → sender's name
       {{from_email}}   → sender's email (set as Reply-To)
       {{subject}}      → email subject
       {{message}}      → message body
       {{to_email}}     → michaelstalin84@gmail.com (or hardcode in template)
  */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run validation first
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    // Check if EmailJS keys are configured
    if (
      EMAILJS_SERVICE_ID  === 'YOUR_SERVICE_ID'  ||
      EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
      EMAILJS_PUBLIC_KEY  === 'YOUR_PUBLIC_KEY'
    ) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    setStatus('loading');

    try {
      const payload = {
        service_id:  EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id:     EMAILJS_PUBLIC_KEY,
        template_params: {
          from_name:  form.name.trim(),
          from_email: form.email.trim(),
          subject:    form.subject.trim(),
          message:    form.message.trim(),
          to_email:   'michaelstalin84@gmail.com', // ← YOUR EMAIL ADDRESS
        },
      };

      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus('success');
        setForm({ name:'', email:'', subject:'', message:'' });
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        throw new Error(`EmailJS error: ${res.status}`);
      }
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const isLoading = status === 'loading';

  /* ── Shared input classes ── */
  const inputBase =
    'w-full px-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all disabled:opacity-60';
  const inputNormal = `${inputBase} border-slate-200 dark:border-slate-700`;
  const inputError  = `${inputBase} border-red-400 dark:border-red-500 focus:ring-red-400/30 focus:border-red-400`;

  return (
    <section id="contact" ref={ref} className="reveal py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SLabel label="Contact" title="Get In Touch" />

        <div className="grid md:grid-cols-2 gap-8">
          {/* ── Left: info links ── */}
          <div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6 text-sm">
              I'm actively looking for{' '}
              <strong className="text-slate-700 dark:text-slate-200">Data Analyst / Data Science</strong>{' '}
              roles. If you have an opportunity or just want to connect, feel free to reach out!
            </p>
            <div className="space-y-3">
              {[
                { icon:'📧', label:'Email',    val:'michaelstalin84@gmail.com',     href:'mailto:michaelstalin84@gmail.com' },
                { icon:'📱', label:'Phone',    val:'+91-7418249945',                href:'tel:+917418249945' },
                { icon:'💼', label:'LinkedIn', val:'abishek-a-6',                  href:'https://linkedin.com/in/abishek-a-6' },
                { icon:'🐱', label:'GitHub',   val:'ABISHEK-A-AI',                 href:'https://github.com/ABISHEK-A-AI' },
              ].map(item => (
                <a key={item.label} href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-sm transition-all group">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">{item.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">{item.val}</p>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Contact Form ── */}
          <div className="card-hover bg-white dark:bg-slate-800/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/80 shadow-sm">

            {/* SUCCESS banner */}
            {status === 'success' && (
              <div className="mb-4 flex items-start gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800">
                <span className="text-green-500 text-lg flex-shrink-0">✅</span>
                <div>
                  <p className="text-sm font-semibold text-green-800 dark:text-green-300">Message sent successfully!</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
              </div>
            )}

            {/* ERROR banner */}
            {status === 'error' && (
              <div className="mb-4 flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800">
                <span className="text-red-500 text-lg flex-shrink-0">❌</span>
                <div>
                  <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                    {EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID'
                      ? 'EmailJS not configured yet.'
                      : 'Failed to send message.'}
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">
                    {EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID'
                      ? 'Please add your EmailJS keys in App.jsx.'
                      : 'Please try again or email me directly.'}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => { setForm(f => ({...f, name: e.target.value})); setErrors(er => ({...er, name: ''})); }}
                  placeholder="Your full name"
                  disabled={isLoading}
                  className={errors.name ? inputError : inputNormal}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => { setForm(f => ({...f, email: e.target.value})); setErrors(er => ({...er, email: ''})); }}
                  placeholder="your@email.com"
                  disabled={isLoading}
                  className={errors.email ? inputError : inputNormal}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Subject <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => { setForm(f => ({...f, subject: e.target.value})); setErrors(er => ({...er, subject: ''})); }}
                  placeholder="e.g. Data Analyst Opportunity"
                  disabled={isLoading}
                  className={errors.subject ? inputError : inputNormal}
                />
                {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={e => { setForm(f => ({...f, message: e.target.value})); setErrors(er => ({...er, message: ''})); }}
                  placeholder="Tell me about the opportunity or just say hello…"
                  disabled={isLoading}
                  className={`${errors.message ? inputError : inputNormal} resize-none`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || status === 'success'}
                className="btn-primary w-full py-3 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:cursor-not-allowed"
                style={{
                  background: status === 'success'
                    ? 'linear-gradient(135deg,#16a34a,#15803d)'
                    : 'linear-gradient(135deg,#2563eb,#0ea5e9)',
                }}>
                {isLoading ? (
                  <>
                    {/* Spinner */}
                    <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Sending…
                  </>
                ) : status === 'success' ? (
                  '✅ Message Sent!'
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="py-8 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-500">© 2026 Abishek A · Built with React & Tailwind CSS</p>
        <div className="flex items-center gap-2">
          {[
            { href:'https://github.com/ABISHEK-A-AI',          label:'GitHub',   svg:<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg> },
            { href:'https://linkedin.com/in/abishek-a-6',       label:'LinkedIn', svg:<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
            { href:'mailto:michaelstalin84@gmail.com',          label:'Email',    svg:<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> },
          ].map((item, i) => (
            <a key={i} href={item.href} aria-label={item.label}
              target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="p-2 rounded-xl text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              {item.svg}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ── Back to Top ── */
function BackToTop() {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const fn = () => setVis(window.scrollY > 500);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
      aria-label="Back to top"
      style={{ transition:'all .3s', opacity: vis?1:0, transform: vis?'translateY(0)':'translateY(12px)', pointerEvents: vis?'auto':'none' }}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 flex items-center justify-center">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>
    </button>
  );
}

/* ── App Root ── */
export default function App() {
  const [dark, setDark]       = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  if (loading) return <Loader onDone={() => setLoading(false)} />;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar dark={dark} setDark={setDark} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
