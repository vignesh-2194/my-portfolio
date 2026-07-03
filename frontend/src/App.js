import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { User, Code, Layers, ChevronRight, FileText, Briefcase, Mail, Phone, MapPin, Send, Award } from 'lucide-react';
import Admin from './Admin';
const API_BASE_URL = window.location.hostname === 'localhost' ? 'http://localhost:8080' : 'https://my-portfolio-backend-1fbr.onrender.com';
export default function App() {
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]); // Added state tracker!
  const [profileData, setProfileData] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const [loading, setLoading] = useState(true);

  // Redirect to Admin Panel if the browser URL contains /admin

  useEffect(() => {
    const fetchProjects = axios.get(`${API_BASE_URL}/api/projects`);
    const fetchCerts = axios.get(`${API_BASE_URL}/api/certifications`);
    const fetchProfile = axios.get(`${API_BASE_URL}/api/profile`);

    Promise.all([fetchProjects, fetchCerts, fetchProfile])
      .then(([projectsRes, certsRes, profileRes]) => {
        setProjects(projectsRes.data);
        setCertifications(certsRes.data);
        setProfileData(profileRes.data);
      })
      .catch((err) => {
        console.error("Database initialization issue:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('Sending message...');
    const bodyFormData = new FormData();
    bodyFormData.append('name', formData.name);
    bodyFormData.append('email', formData.email);
    bodyFormData.append('subject', formData.subject);
    bodyFormData.append('message', formData.message);

    try {
      const res = await axios.post(`${API_BASE_URL}/api/contact`, bodyFormData);
      if (res.data.status === "Success") {
        setFormStatus('Message saved to MongoDB successfully! ✅');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormStatus('Server configuration issue.');
      }
    } catch (err) {
      setFormStatus('Could not reach database server.');
    }
  };

  const skills = [
    { name: "HTML5 / CSS3", level: 95 },
    { name: "Tailwind CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "React.js", level: 90 },
    { name: "Python / FastAPI", level: 85 },
    { name: "Node.js / Express.js", level: 85 },
    { name: "SQL & MongoDB", level: 80 },
    { name: "LLM APIs & Prompts", level: 90 },
    { name: "LangChain / AutoGen", level: 80 },
    { name: "Pandas & NumPy", level: 85 },
    { name: "Scikit-Learn AI", level: 75 },
    { name: "AWS / Docker / Git", level: 80 }
  ];


  const stats = [
    { value: "50+", label: "Projects Completed" },
    { value: "2+", label: "Years Experience" },
    { value: "20+", label: "Happy Clients" },
    { value: "10+", label: "Technologies" }
  ];

  const experience = [
    { year: "2025 - 2026", role: "Full Stack Developer with AI", company: "Innternshala", desc: "Working on scalable web applications using React, Tailwind CSS and MERN stacks with AI Integration." },
    { year: "2024 - 2024", role: "Cyber Security with IBMQradar", company: "SmartinternZ", desc: "A Cybersecurity Specialist protects digital assets, networks, systems, and data from cyber threats, unauthorized access, and malicious attacks." },
    { year: "2024 - 2026", role: "AI Engineering Intern", company: "Udemy", desc: "An AI Engineer designs, builds, and deploys intelligent algorithms and machine learning models to create software applications that can reason, learn, and automate complex tasks." }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // SECURED ADMIN ROUTE CHECKER
  if (window.location.href.includes('/admin')) {
    // Choose your secret password here (Change 'MySecretPassword123' to whatever you want!)
    const SECRET_PASSWORD = "MySecretPassword123";

    // Ask the user for the password using a browser popup
    const userEnteredPassword = prompt("Please enter the Admin Password to access this portal:");

    if (userEnteredPassword === SECRET_PASSWORD) {
      return (
        <Admin
          projects={projects}
          setProjects={setProjects}
          certifications={certifications}
          setCertifications={setCertifications}
          profileData={profileData}
          setProfileData={setProfileData}
          API_BASE_URL={API_BASE_URL}
        />
      );
    } else {
      // If the password is wrong, redirect them back to the homepage
      alert("Access Denied! Incorrect Password.");
      window.location.href = "/";
      return null;
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#020617', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ width: '50px', height: '50px', border: '5px solid #1e293b', borderTop: '5px solid #38bdf8', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <h3 style={{ marginTop: '20px', color: '#94a3b8', letterSpacing: '1px' }}>Synchronizing Portfolio Core Engine...</h3>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans tracking-wide selection:bg-sky-500/30 selection:text-sky-300 scroll-smooth">

      {/* 1. TOP FLOATING STICKY NAVIGATION BLUR HEADER */}
      <header className="fixed top-0 left-0 w-full h-16 bg-[#020617]/70 backdrop-blur-xl border-b border-slate-900/60 flex items-center justify-between px-6 md:px-16 z-50">
        <div className="font-black text-xl tracking-tighter bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-transparent">YR</div>
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-400">
          <a href="#home" className="hover:text-sky-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-sky-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-sky-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-sky-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-sky-400 transition-colors">Experience</a>
          <a href="#certifications" className="hover:text-sky-400 transition-colors">Certifications</a> {/* Added this line! */}
          <a href="#contact" className="hover:text-sky-400 transition-colors">Contact</a>
        </nav>
        <a href="#contact" className="px-4 py-1.5 text-xs font-bold rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 flex items-center gap-1.5 hover:bg-sky-500/20 transition-all">
          Let's Talk <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        </a>
      </header>

      {/* 2. DOCK BAR NAVIGATION PANEL (LEFT EDGE) */}
      {/* --- PREMIUM VERTICAL DOCK BAR (LEFT EDGE) --- */}
      <aside className="w-14 fixed left-4 top-1/2 -translate-y-1/2 h-[420px] bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-2xl hidden lg:flex flex-col items-center justify-between py-6 z-40 shadow-[0_0_20px_rgba(0,0,0,0.3)]">
        <div className="flex flex-col gap-5 items-center w-full">
          <a href="#home" className="p-2 text-sky-400 bg-sky-500/10 rounded-xl transition-all duration-300 shadow-[0_0_10px_rgba(56,189,248,0.2)]"><User size={18} /></a>
          <a href="#about" className="p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300"><User size={18} /></a>
          <a href="#skills" className="p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300"><Layers size={18} /></a>
          <a href="#projects" className="p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300"><Code size={18} /></a>
          <a href="#experience" className="p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300"><Briefcase size={18} /></a>
        </div>

        {/* Contact indicator at bottom of sidebar */}
        <div className="flex flex-col items-center gap-4 w-full">
          <div className="w-full h-[1px] bg-slate-800" />
          <a href="#contact" className="p-2 text-slate-500 hover:text-sky-400 transition-colors duration-300"><Mail size={18} /></a>
        </div>
      </aside>


      {/* MAIN CONTENT CANVAS */}
      <main className="lg:ml-14 px-6 md:px-16 pt-24 pb-12 max-w-6xl mx-auto space-y-32">

        {/* 3. FULL-STACK INTRO HERO UNIT */}
        <section id="home" className="min-h-[70vh] flex flex-col md:flex-row items-center justify-between gap-12 pt-8 relative scroll-mt-20">

          {/* Left Text Block */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-4 md:max-w-xl order-2 md:order-1">
            <span className="text-sm font-semibold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">Hey there! 👋</span>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">I'm <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 bg-clip-text text-transparent">YegnaeswaraRao Petla</span></h1>
            <h3 className="text-lg md:text-xl font-medium text-slate-300">Full Stack <span className="text-sky-400">AI Engineer</span></h3>
            <p className="text-slate-400 text-sm leading-relaxed">Transforming complex AI models into beautiful, intuitive web experiences. I design and build modern websites that leverage the power of automation and machine learning to solve real-world user problems seamlessly.</p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="px-6 py-3 text-sm font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl hover:opacity-90 shadow-[0_0_20px_rgba(56,189,248,0.3)] flex items-center gap-2">Hire Me <ChevronRight size={16} /></a>
              <a
                href="/YEGNAESWARARAO_RESUME.pdf"
                download="YEGNAESWARARAO_RESUME_download.pdf"
                className="px-6 py-3 text-xs font-bold border border-slate-800 bg-slate-900/40 rounded-xl text-slate-300 hover:bg-slate-900/80 transition-all flex items-center gap-2"
              >
                Download Resume ↓
              </a>

            </div>
            {/* Exact True Vector Brand Logos - Find Me On Row */}
            <div className="space-y-3 pt-6 border-t border-slate-900/60 max-w-xs">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">Find me on</span>
              <div className="flex gap-2.5 text-slate-400 items-center">

                {/* 1. GitHub Logo */}
                <a href="https://github.com/vignesh-2194" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center bg-slate-900/40 hover:bg-sky-500/10 hover:text-sky-400 rounded-xl border border-slate-800/80 transition-all duration-300 hover:border-sky-500/30">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                </a>

                {/* 2. LinkedIn Logo */}
                <a href="https://www.linkedin.com/in/vigneshpetla/" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center bg-slate-900/40 hover:bg-sky-500/10 hover:text-sky-400 rounded-xl border border-slate-800/80 transition-all duration-300 hover:border-sky-500/30">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                </a>

                {/* 3. Twitter / X Logo */}
                <a href="https://x.com" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center bg-slate-900/40 hover:bg-sky-500/10 hover:text-sky-400 rounded-xl border border-slate-800/80 transition-all duration-300 hover:border-sky-500/30">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>

                {/* 4. Instagram Logo */}
                <a href="https://www.instagram.com/vignesh_is_vignesh/" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center bg-slate-900/40 hover:bg-sky-500/10 hover:text-sky-400 rounded-xl border border-slate-800/80 transition-all duration-300 hover:border-sky-500/30">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>

                {/* 5. Custom Code / LeetCode Bracket Silhouette */}
                <a href="https://leetcode.com/u/yegnaeswararaopetla/" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center bg-slate-900/40 hover:bg-sky-500/10 hover:text-sky-400 rounded-xl border border-slate-800/80 transition-all duration-300 hover:border-sky-500/30">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </a>

              </div>
            </div>

          </motion.div>
          {/* Socials Sub-Row (Find Me On Matching Image) */}


          {/* Right Floating Image Block (Far Edge Aligned) */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="relative order-1 md:order-2 flex items-center justify-end p-4 w-full md:w-auto md:-mr-16 md:translate-x-4">
            <motion.div animate={{ scale: [1, 1.03, 1], rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute w-80 h-80 md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/10 to-purple-500/20 blur-3xl shadow-[0_0_50px_rgba(56,189,248,0.35)] right-0" />
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-slate-800 p-1.5 bg-slate-900/50 backdrop-blur-md shadow-2xl overflow-hidden hover:border-sky-400/50 transition-colors duration-500 relative z-10">
              <img src="/profile.jpeg" alt="Yegnaeswara Rao Profile" className="w-full h-full object-cover object-[center_15%] rounded-full transition-all duration-700 filter grayscale hover:grayscale-0" />
            </motion.div>
          </motion.div>
        </section>

        {/* 4. SPLIT BIOGRAPHY DISPLAY BLOCK */}

        {/* --- PERFECT BLUEPRINT MATCH ABOUT & SKILLS MATRIX SECTION --- */}

        {/* --- SECTION 1: BREAKOUT HORIZONTAL ABOUT ME CONTAINER --- */}
        {/* --- SECTION 1: MAXIMUM RIGHT BREAKOUT HORIZONTAL CONTAINER --- */}
        <div className="w-full xl:w-[108%] xl:-mr-24 xl:translate-x-3 relative block clear-both float-none scroll-mt-20" id="about">



          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="w-full bg-[#090d1f]/40 border border-slate-900/80 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-8"
          >

            {/* Left Side Accent Portrait Frame */}
            <div className="relative group w-full aspect-[4/5] max-w-[155px] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-1 flex-shrink-0">
              <div className="absolute inset-0 border border-sky-500/20 rounded-2xl pointer-events-none" />
              <img
                src="/profile.jpeg"
                alt="Yegnaeswara Rao Portrait"
                className="w-full h-full object-cover rounded-xl object-[center_15%]"
              />
              <span className="absolute bottom-3 left-3 text-[10px] font-serif text-sky-400/80 bg-slate-950/60 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-900">Yegna</span>
            </div>
            {/* Right Side: Horizontal Text Details - Maximized Width */}
            <div className="flex-1 space-y-5 w-full text-left">
              <div className="space-y-1.5">
                <h2 className="text-base font-bold text-sky-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span> About Me
                </h2>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-none">
                  I'm a passionate Full Stack Developer and AI Engineer specialized in building highly responsive web architectures and integrating intelligent workflows. With a robust command spanning modern frontend modules, cloud database management, and cutting-edge large language models, I transform complex concepts into clean, resilient software applications.
                </p>
              </div>

              {/* Maximized Horizontal Split Grid */}
              <div className="text-xs space-y-2 text-slate-400 pt-4 border-t border-slate-900/40 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                <div className="flex gap-2"><span className="w-16 font-semibold text-slate-400">Name:</span> <span className="text-slate-200">Yegnaeswara Rao</span></div>
                <div className="flex gap-2"><span className="w-16 font-semibold text-slate-400">Email:</span> <span className="text-slate-400 text-sky-400/90 hover:underline cursor-pointer">yegnaeswararao@example.com</span></div>
                <div className="flex gap-2"><span className="w-16 font-semibold text-slate-400">Location:</span> <span className="text-slate-200">Visakhapatnam, India</span></div>
                <div className="flex gap-2 items-center"><span className="w-16 font-semibold text-slate-400">Status:</span> <span className="flex items-center gap-1.5 text-slate-200">Open to Opportunities <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span></span></div>
              </div>
            </div>

          </motion.div>
        </div>

        {/* --- SECTION 2: MAXIMUM RIGHT BREAKOUT TECHNICAL SKILLS BLOCK --- */}
        {/* --- SECTION 2: MAXIMUM RIGHT BREAKOUT TECHNICAL SKILLS BLOCK --- */}
        <div className="w-full xl:w-[122%] xl:-mr-36 xl:translate-x-3 relative block clear-both float-none scroll-mt-20 mt-12" id="skills">

          <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="w-full bg-[#090d1f]/40 border border-slate-900/80 rounded-3xl p-6 md:p-8 shadow-2xl space-y-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Left Side Expanded Column: 24 Original Vector Brand Icons & Sliders */}
              <div className="lg:col-span-9 space-y-8">
                <h2 className="text-sm font-bold text-sky-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span> Technical Proficiencies
                </h2>

                {/* High-Fidelity 24 Vector Brand Grid Tray */}
                {/* --- ENLARGED HIGH-FIDELITY VECTOR ICON MATRIX TRAY (FIRST HALF) --- */}
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 pb-6">

                  {/* 1. HTML5 */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-orange-500 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.7 6H6.9l.3 3.3h10l-.4 4.1-3.8 1.2-3.8-1.2-.2-2.5H5.7l.4 5.8 5.9 1.9 5.9-1.9 1-10.7z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">HTML5</span>
                  </div>

                  {/* 2. CSS3 */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-blue-500 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.6 6H6.8l.2 3.3h10l-.2 3H12v2.2l3.4-1.1.3-3.6h3.3l-.7 7.7-6.3 2-6.3-2-.4-4.8h3.3l.2 2.2 3.2 1V11.3H7.4L7 6h10.1z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">CSS3</span>
                  </div>

                  {/* 3. Tailwind CSS */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-cyan-400 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M12 6.018C15.565 6.018 18 8.441 18 12c0 3.565-2.435 6.018-6 6.018-3.565 0-6-2.453-6-6.018 0-3.565 2.435-5.982 6-5.982zm0-3.664C6.31 2.354 2 6.57 2 12c0 5.43 4.31 9.646 10 9.646 5.69 0 10-4.216 10-9.646 0-5.43-4.31-9.646-10-9.646z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Tailwind</span>
                  </div>

                  {/* 4. JavaScript */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-amber-400 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M0 0h24v24H0V0zm22.034 18.113c-.155-1.196-.832-2.146-2.433-2.146-1.517 0-2.204.833-2.204 1.92 0 1.243.684 1.74 2.146 2.302l.61.238c1.644.629 2.524 1.344 2.524 3.256 0 2.22-1.74 3.321-4.246 3.321-2.483 0-3.954-1.208-4.166-3.32h2.951c.078.851.524 1.289 1.402 1.289.815 0 1.306-.4 1.306-1.042 0-.745-.443-1.089-1.631-1.6l-.612-.239c-1.777-.668-2.613-1.464-2.613-3.238 0-1.89 1.427-3.203 3.901-3.203 2.564 0 3.731 1.209 3.951 3.213h-2.929zM10.231 11.233h2.929v8.324c0 1.488-.1 2.316-.484 2.871-.564.832-1.516 1.15-2.813 1.15-2.008 0-3.041-1.012-3.275-2.618h2.913c.094.613.435.91 1.059.91.547 0 .787-.234.787-.996V11.233z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">JavaScript</span>
                  </div>

                  {/* 5. React JS */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-sky-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="12" rx="11" ry="4.2" /><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">React JS</span>
                  </div>

                  {/* 6. Python */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-yellow-500 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M14.25.18l.9.2.2.75-.4 1.8h-1.5v-1.5h-3v1.5H9l-.4-1.8.2-.75.9-.2h4.55zM12 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 14.5a7.5 7.5 0 0 1-7.5-7.5h15a7.5 7.5 0 0 1-7.5 7.5z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Python</span>
                  </div>

                  {/* 7. Node JS */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-emerald-500 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M11.516 1.37a1.055 1.055 0 0 1 .968 0l8.91 4.792a1.056 1.056 0 0 1 .55 1.002V16.84a1.055 1.055 0 0 1-.55 1l-8.91 4.79a1.055 1.055 0 0 1-.968 0l-8.91-4.79a1.055 1.055 0 0 1-.55-1V7.164a1.055 1.055 0 0 1 .55-1l8.91-4.794zM12 3.125l-7.395 3.98v8.031l7.395 3.98 7.395-3.98V7.106L12 3.125z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Node JS</span>
                  </div>

                  {/* 8. Express JS */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <span className="text-white text-base md:text-lg font-black px-1.5 border border-slate-800 rounded group-hover:scale-105 transition-transform">ex</span>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Express JS</span>
                  </div>

                  {/* 9. SQL */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-cyan-600 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">SQL</span>
                  </div>

                  {/* 10. MongoDB */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-green-500 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M12 0c-.394 0-.74.154-1.031.438C9.5 1.844 7.219 5.86 7.219 8.656c0 1.938.828 3.563 2.188 4.656-.47-.281-1.047-.797-1.406-1.25C7.547 11.484 7 10.39 7 9.219c0-2.313 1.938-5.75 3.5-7.188.14-.125.328-.219.5-.219s.36.094.5.219c1.563 1.438 3.5 4.875 3.5 7.188 0 1.172-.547 2.266-1.000 2.844-.359.453-.938.969-1.406 1.25C15.938 12.219 16.781 10.594 16.781 8.656c0-2.796-2.281-6.812-3.75-8.218C12.74.154 12.394 0 12 0z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">MongoDB</span>
                  </div>

                  {/* 11. LLM APIs */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-purple-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 2a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3 3 3 0 0 0 3-3V5a3 3 0 0 0-3-3zM4 14a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6H4v-6z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">LLM APIs</span>
                  </div>

                  {/* 12. FastAPI */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-teal-400 fill-current group-hover:scale-105 transition-transform" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">FastAPI</span>
                  </div>

                  {/* 13. Prompt Eng */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-indigo-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Prompt Eng</span>
                  </div>

                  {/* 14. Pandas */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-slate-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18M7 16l4-4 4 4 6-6" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Pandas</span>
                  </div>

                  {/* 15. NumPy */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-blue-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">NumPy</span>
                  </div>

                  {/* 16. Scikit-Learn */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-orange-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.48 2 12s4.477 10 10 10zM12 6v6l4 2" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Scikit-Lrn</span>
                  </div>

                  {/* 17. AWS */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-amber-500 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6.5 16.5h11a3.5 3.5 0 0 0 0-7H17a5.5 5.5 0 0 0-10.5-2A4.5 4.5 0 0 0 6.5 16.5z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">AWS</span>
                  </div>

                  {/* 18. Docker */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-sky-500 fill-current" viewBox="0 0 24 24"><path d="M23.36 10.3a1.53 1.53 0 0 0-.44-1.04 1.48 1.48 0 0 0-1.14-.38h-1.63v1.65h1.63a1.47 1.47 0 0 0 1.58-1.23zM2 13.52c0 .8.66 1.46 1.47 1.46h17c.8 0 1.47-.66 1.47-1.46v-2.14H2v2.14zM4.15 11h1.64V9.35H4.15V11zm2.18 0h1.63V9.35H6.33V11zm2.17 0h1.63V9.35H8.5V11zm2.18 0h1.63V9.35h-1.63V11zm2.17 0h1.63V9.35h-1.63V11zm2.18 0h1.63V9.35h-1.63V11z" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Docker</span>
                  </div>

                  {/* 19. Llama */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-rose-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" /><path d="M12 7v5l3 3" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Llama</span>
                  </div>

                  {/* 20. LangChain */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-emerald-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4M3 12h.01M21 12h.01M12 3h.01M12 21h.01" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">LangChain</span>
                  </div>

                  {/* 21. Claude */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-amber-600 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 3v18M3 12h18M12 3L3 12m9-9l9 9m-9 9l-9-9m9 9l9-9" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Claude</span>
                  </div>

                  {/* 22. Git */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-orange-600 fill-current" viewBox="0 0 24 24"><path d="M23.384 11.41L12.59.616a.824.824 0 00-1.168 0L8.629 3.41l3.193 3.193a2.795 2.795 0 013.916 3.916l3.111 3.11a2.81 2.81 0 01.127 3.84l4.51-4.51a.824.824 0 000-1.168" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">Git</span>
                  </div>

                  {/* 23. AutoGen */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-purple-500 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.48 2 12s4.477 10 10 10z" /><circle cx="12" cy="12" r="3" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">AutoGen</span>
                  </div>

                  {/* 24. AI WebDesign */}
                  <div className="aspect-square bg-[#0c102b] border border-slate-900 rounded-xl flex flex-col items-center justify-center p-2 text-center transition-all duration-300 shadow-md hover:border-sky-500/20 group">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-fuchsia-400 fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                    <span className="text-[10px] font-bold text-slate-400 mt-2 tracking-tight">AI Design</span>
                  </div>

                </div>

                {/* Proficiency Breakdown Sliding Sliders Matrix */}
                <div className="space-y-4 pt-6 border-t border-slate-900/40">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block">Proficiency Breakdown</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                    {skills.map((skill, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium">
                          <span className="text-slate-300 flex items-center gap-1.5"><span className="text-[10px] text-slate-600">⚡</span>{skill.name}</span>
                          <span className="text-sky-400 font-bold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900/60 p-[1px]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-blue-600 to-sky-400 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.2)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side Column: Independent Analytics Metrics Tracker Card (Locked to Right Edge) */}
              <div className="lg:col-span-3 h-full flex flex-col gap-4 bg-slate-950/40 border border-slate-900/80 rounded-2xl p-5 shadow-inner self-stretch justify-center">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block mb-2 text-center lg:text-left">Track Record</span>
                {[
                  { val: "10+", desc: "Projects Completed" },
                  { val: "2+", desc: "Years Experience" },
                  { val: "5+", desc: "Happy Clients" },
                  { val: "10+", desc: "Technologies Mastered" }
                ].map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-4 group pl-2 py-2 border-b border-slate-900/20 last:border-0">
                    <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-sm text-sky-400/80 shadow-md group-hover:border-sky-500/20 transition-colors">📈</div>
                    <div className="flex flex-col">
                      <span className="text-base font-black tracking-tight text-slate-100 leading-none">{stat.val}</span>
                      <span className="text-[10px] text-slate-400 font-medium mt-1 tracking-wide leading-tight">{stat.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.section>
        </div>



        {/* --- DYNAMIC DATABASE PORTFOLIO WORK GRID --- */}
        <section id="projects" className="w-full xl:w-[122%] xl:-mr-36 xl:translate-x-6 relative block clear-both float-none space-y-4 scroll-mt-20">

          <h2 className="text-lg font-bold text-sky-400">• Featured Projects</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">

            {projects.map((proj, index) => (
              <motion.div key={index} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} whileHover={{ y: -6 }} className="bg-slate-900/20 backdrop-blur-md border border-slate-800 rounded-3xl overflow-hidden shadow-xl group transition-all duration-300">
                <div className="w-full aspect-[16/10] bg-slate-950 overflow-hidden relative">
                  <img src={proj.image_url} alt={proj.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-base font-bold text-slate-200">{proj.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed h-12 overflow-hidden">{proj.description}</p>
                  <div className="flex gap-4 pt-2 text-xs font-semibold">
                    <a href={proj.live_link} target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">Live Demo →</a>
                    <a href={proj.github_link} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">GitHub</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        {/* --- EXPERIENCE TIMELINE & TESTIMONIAL DUAL ROW --- */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Experience Timeline */}
          <section id="experience" className="space-y-6 scroll-mt-20">
            <h2 className="text-lg font-bold text-sky-400">• Experience Timeline</h2>
            <div className="space-y-6 relative border-l-2 border-slate-800/80 ml-4 pl-6">
              {experience.map((exp, index) => (
                <motion.div key={index} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-sky-400 group-hover:scale-125 border-4 border-[#020617] transition-all duration-300" />
                  <span className="text-xs font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">{exp.year}</span>
                  <h3 className="text-base font-bold mt-2 text-slate-200">{exp.role} <span className="text-slate-500 font-normal">at {exp.company}</span></h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{exp.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Premium Review Testimonial Card */}
          <section className="space-y-6">
            <h2 className="text-lg font-bold text-sky-400">• What Clients Say</h2>
            <div className="bg-slate-900/20 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 shadow-xl relative overflow-hidden space-y-4">
              <span className="text-5xl font-serif text-sky-500/20 absolute top-4 left-4 select-none">“</span>
              <p className="text-slate-300 text-xs italic leading-relaxed pt-4 relative z-10">
                YegnaeswaraRao is an exceptional developer who delivered high-quality work completely on time. His meticulous attention to layout details and analytical problem-solving skills are outstanding!
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-slate-900/60">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-sky-400 border border-slate-700">SJ</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Dr. Naresh Petla</h4>
                  <p className="text-[10px] text-slate-500">CEO, Vet Care Hospital</p>
                </div>
                <div className="ml-auto text-amber-400 text-xs tracking-tighter">★★★★★</div>
              </div>
            </div>
          </section>
        </div>

        {/* --- OFFICIAL CERTIFICATIONS GRID CONTAINER --- */}
        {/* --- OFFICIAL CERTIFICATIONS DYNAMIC VIEW PORT WITH DOWNLOADS --- */}
        <section id="certifications" className="w-full xl:w-[122%] xl:-mr-36 xl:translate-x-6 relative block clear-both float-none space-y-4 scroll-mt-20">
          <h2 className="text-sm font-bold text-sky-400 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span> Certifications
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {certifications.length === 0 ? (
              <p className="text-slate-500 text-xs italic p-4 col-span-full text-left">No certifications uploaded in MongoDB yet. Use Swagger to insert records!</p>
            ) : (
              certifications.map((cert, index) => (
                <div key={index} className="bg-[#090d1f]/40 border border-slate-900 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 group hover:border-sky-500/20 transition-all duration-300 text-left">
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                      <Award size={18} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-950/60 border border-slate-900 px-2 py-0.5 rounded-full">{cert.date}</span>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-200 group-hover:text-sky-400 transition-colors">{cert.name}</h3>
                    <p className="text-[10px] text-slate-500 mt-1">{cert.issuer}</p>
                  </div>
                  {/* Download Action Trigger Trigger Row */}
                  <div className="pt-2 border-t border-slate-900/60 flex items-center justify-between">
                    <a
                      href={cert.download_url}
                      download={`Certificate_${index}.pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 bg-sky-500/5 hover:bg-sky-500/10 px-2.5 py-1.5 rounded-lg border border-sky-500/10 transition-all"
                    >
                      Download PDF ↓
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>


        {/* --- SECURE DATABASE CONTACT DATA FORMS --- */}
        <section id="contact" className="space-y-6 pt-12 scroll-mt-20">
          <h2 className="text-lg font-bold text-sky-400">• Let's Connect</h2>
          <div className="grid md:grid-cols-12 gap-8 items-start">

            <form onSubmit={handleFormSubmit} className="md:col-span-7 space-y-4 bg-slate-900/10 border border-slate-800 rounded-3xl p-6 shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" name="name" required placeholder="Your Name" value={formData.name} onChange={handleInputChange} className="bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400 w-full transition-all" />
                <input type="email" name="email" required placeholder="Your Email" value={formData.email} onChange={handleInputChange} className="bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400 w-full transition-all" />
              </div>
              <input type="text" name="subject" required placeholder="Subject" value={formData.subject} onChange={handleInputChange} className="bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400 w-full transition-all" />
              <textarea name="message" rows="4" required placeholder="Your Message" value={formData.message} onChange={handleInputChange} className="bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400 w-full transition-all resize-none"></textarea>
              <button type="submit" className="w-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-xl py-3 text-xs font-bold text-white hover:opacity-90 shadow-[0_0_15px_rgba(56,189,248,0.2)] flex items-center justify-center gap-2 transition-all">
                Send Message <Send size={14} />
              </button>
              {formStatus && <p className="text-xs text-sky-400 italic mt-2 text-center">{formStatus}</p>}
            </form>

            <div className="md:col-span-5 space-y-4">
              <div className="bg-slate-900/20 backdrop-blur-md border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl text-xs text-slate-400">
                <div className="flex items-center gap-3"><Mail size={16} className="text-sky-400" /> <span>petlavignesh@gmail.com</span></div>
                <div className="flex items-center gap-3"><Phone size={16} className="text-sky-400" /> <span>+91 9398900802</span></div>
                <div className="flex items-center gap-3"><MapPin size={16} className="text-sky-400" /> <span>Visakhapatnam, India</span></div>
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
