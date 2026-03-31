import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, Variants, useTransform } from 'framer-motion';
import { AKASH_INFO, SOCIAL_LINKS, NAVIGATION } from './constants';
import { SparkleCursor, MagneticButton, TiltCard, FlameSparkles, ECGWaveform, CreativeSparkles } from './components/ModernWidgets';
import { MirrorlessCamera } from './components/MirrorlessCamera';
import { PhotographyGallery } from './components/PhotographyGallery';
import { CinematicShowcase } from './components/CinematicShowcase';

const RESUME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Akash Ghosh - Registered Nurse Resume</title>
    <style>
        :root {
            --primary-color: #2c3e50;
            --text-color: #333;
            --link-color: #004a99;
            --line-color: #e0e0e0;
        }

        * { box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Arial, sans-serif; 
            line-height: 1.5; 
            color: var(--text-color); 
            margin: 0; 
            padding: 20px;
            background-color: #f4f4f4;
        }

        .page {
            width: 100%;
            max-width: 210mm;
            min-height: 297mm;
            padding: 40px 50px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        header {
            text-align: center;
            margin-bottom: 20px;
        }

        h1 {
            margin: 0;
            font-size: 30px;
            color: var(--primary-color);
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .contact-info {
            font-size: 11.5px;
            color: #555;
            margin-top: 10px;
            border-top: 1px solid var(--line-color);
            padding-top: 10px;
        }

        .contact-info a {
            color: var(--link-color);
            text-decoration: none;
        }

        h2 {
            font-size: 14px;
            color: var(--primary-color);
            text-transform: uppercase;
            border-bottom: 2px solid var(--primary-color);
            margin: 20px 0 10px 0;
            padding-bottom: 3px;
        }

        .summary { font-size: 11.5px; text-align: justify; margin-bottom: 15px; }

        .section-item { margin-bottom: 12px; }
        
        .title-row {
            display: flex;
            justify-content: space-between;
            font-weight: bold;
            font-size: 12.5px;
            color: #000;
        }

        .subtitle-row {
            display: flex;
            justify-content: space-between;
            font-style: italic;
            font-size: 11.5px;
            color: #666;
            margin-bottom: 3px;
        }

        ul {
            margin: 0 0 5px 20px;
            padding: 0;
            font-size: 11.5px;
        }

        li { margin-bottom: 2px; }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 15px;
            font-size: 11.5px;
        }

        .skills-grid b {
            display: block;
            margin-bottom: 5px;
            color: var(--primary-color);
            border-bottom: 1px solid #eee;
        }

        footer {
            margin-top: 30px;
            text-align: center;
            font-size: 11px;
            color: #777;
            border-top: 1px solid var(--line-color);
            padding-top: 10px;
        }

        @media print {
            body { background: none; padding: 0; }
            .page { margin: 0; box-shadow: none; width: 100%; }
        }

        @media (max-width: 600px) {
            .page { padding: 20px; }
            .skills-grid { grid-template-columns: 1fr; }
            .title-row { flex-direction: column; }
            .subtitle-row { flex-direction: column; }
        }
    </style>
</head>
<body>

<div class="page">
    <header>
        <h1>Akash Ghosh</h1>
        <div class="contact-info">
            Hebbal, Bangalore, 560045 | 📞 +91 8617630217 | ✉️ akashghosh2596@gmail.com<br>
            🔗 <a href="http://www.google.com/url?q=http%3A%2F%2Fwww.linkedin.com%2Fin%2Fakash-ghosh-profile-view&sa=D&sntz=1&usg=AOvVaw2KCjByi0UPDBtndy47_YSe" target="_parent">LinkedIn Profile</a> | 
            🌐 <a href="https://akash-ghosh-portfolio.netlify.app/" target="_parent">Portfolio Website</a>
        </div>
    </header>

    <div class="summary">
        Dynamic Registered Nurse with specialized experience in intensive care settings (ICU/PICU). 
        Expertise in high-acuity patient monitoring, critical thinking, and clinical education. 
        Highly proficient in Smart ICU technologies and committed to fostering collaborative 
        environments within healthcare teams to promote optimal patient outcomes.
    </div>

    <h2>Professional Experience</h2>
    
    <div class="section-item">
        <div class="title-row">
            <span>Cloudphysician Healthcare PVT. LTD.</span>
            <span>12/2024 – Present</span>
        </div>
        <div class="subtitle-row">
            <span>Smart ICU Staff Nurse</span>
            <span>Bengaluru</span>
        </div>
        <ul>
            <li>Monitor and manage critically ill patients using advanced remote Tele-ICU technology.</li>
            <li>Provide clinical education to patients and families regarding nutrition and medication adherence.</li>
        </ul>
    </div>

    <div class="section-item">
        <div class="title-row">
            <span>Narayana Health</span>
            <span>03/2024 – 12/2024</span>
        </div>
        <div class="subtitle-row">
            <span>Staff Nurse (Paediatric Intensive Care Unit)</span>
            <span>Bengaluru</span>
        </div>
        <ul>
            <li>Delivered high-acuity care in the PICU, ensuring vigilant vital monitoring and clinical response.</li>
            <li>Executed complex medical treatment plans in collaboration with senior consultants.</li>
        </ul>
    </div>

    <h2>Internship Experience</h2>
    <div class="section-item">
        <div class="title-row">
            <span>Clinical Intern | Narayana Hrudayalaya</span>
            <span>01/2022 – 10/2023</span>
        </div>
        <ul>
            <li>Exposure in MICU, PICU, NICU, CCU, Emergency, and Antenatal/Postnatal wards.</li>
            <li>Completed a specialized 6-month Mental Health Internship at <strong>NIMHANS</strong>, Bangalore.</li>
            <li>Served as Community Health Nurse in rural PHC and CHC settings.</li>
        </ul>
    </div>

    <h2>Education</h2>
    <div class="section-item">
        <div class="title-row">
            <span>General Nursing and Midwifery (GNM)</span>
            <span>2020 – 2024</span>
        </div>
        <div class="subtitle-row">Narayana Hrudayalaya School of Nursing, Bengaluru</div>
    </div>
    <div class="section-item">
        <div class="title-row">
            <span>Higher Secondary & Secondary Education</span>
            <span>2016 – 2020</span>
        </div>
        <div class="subtitle-row">Visva-Bharati University, West Bengal</div>
    </div>

    <h2>Skills & Languages</h2>
    <div class="skills-grid">
        <div class="grid-item">
            <b>Clinical & IT</b>
            • Critical Care (ICU/PICU)<br>
            • ACLS & BLS Certified<br>
            • Smart ICU Monitoring<br>
            • MS Office Suite
        </div>
        <div class="grid-item">
            <b>Core Competencies</b>
            • Critical Thinking<br>
            • Leadership & Multitasking<br>
            • Conflict Resolution<br>
            • Patient Counseling
        </div>
        <div class="grid-item">
            <b>Languages</b>
            • English (Proficient)<br>
            • Hindi (Proficient)<br>
            • Bengali (Native)
        </div>
    </div>

    <footer>
        <span id="current-date"></span>
    </footer>
</div>

<script>
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    document.getElementById('current-date').textContent = today;
</script>

</body>
</html>`;

const CREATIVE_RESUME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Akash Ghosh - Tech & Creative Professional</title>
    <style>
        :root {
            --primary-color: #1a1a1a;
            --secondary-color: #444;
            --accent-color: #004a99;
            --line-color: #ddd;
        }

        * { box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Arial, sans-serif; 
            line-height: 1.4; 
            color: var(--primary-color); 
            margin: 0; 
            padding: 20px;
            background-color: #f0f0f0;
        }

        .page {
            width: 100%;
            max-width: 210mm;
            min-height: 297mm;
            padding: 40px 45px;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        header {
            text-align: center;
            margin-bottom: 20px;
        }

        h1 {
            margin: 0;
            font-size: 32px;
            text-transform: uppercase;
            letter-spacing: 3px;
        }

        .contact-info {
            font-size: 11px;
            color: #555;
            margin-top: 10px;
            border-top: 1px solid var(--line-color);
            padding-top: 10px;
        }

        .contact-info a {
            color: var(--accent-color);
            text-decoration: none;
        }

        h2 {
            font-size: 14px;
            color: white;
            background: var(--primary-color);
            text-transform: uppercase;
            padding: 5px 10px;
            margin: 18px 0 10px 0;
            letter-spacing: 1px;
        }

        .summary { font-size: 11.5px; text-align: justify; margin-bottom: 15px; border-left: 3px solid var(--accent-color); padding-left: 15px; }

        .section-item { margin-bottom: 12px; }
        
        .title-row {
            display: flex;
            justify-content: space-between;
            font-weight: bold;
            font-size: 12.5px;
        }

        .subtitle-row {
            display: flex;
            justify-content: space-between;
            font-style: italic;
            font-size: 11.5px;
            color: #666;
            margin-bottom: 3px;
        }

        ul {
            margin: 0 0 5px 20px;
            padding: 0;
            font-size: 11px;
        }

        li { margin-bottom: 2px; }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 15px;
            font-size: 10.5px;
        }

        .grid-item b {
            display: block;
            margin-bottom: 5px;
            color: var(--accent-color);
            border-bottom: 1px solid #eee;
            text-transform: uppercase;
            font-size: 10px;
        }

        footer {
            margin-top: 30px;
            text-align: center;
            font-size: 10px;
            color: #888;
            border-top: 1px solid var(--line-color);
            padding-top: 10px;
        }

        @media print {
            body { background: none; padding: 0; }
            .page { margin: 0; box-shadow: none; width: 100%; }
        }

        @media (max-width: 600px) {
            .page { padding: 20px; }
            .skills-grid { grid-template-columns: 1fr; }
            .title-row { flex-direction: column; }
            .subtitle-row { flex-direction: column; }
        }
    </style>
</head>
<body>

<div class="page">
    <header>
        <h1>Akash Ghosh</h1>
        <div class="contact-info">
            Hebbal, Bangalore, 560045 | 📞 +91 8617630217 | ✉️ akashghosh2596@gmail.com<br>
            🔗 <a href="http://www.google.com/url?q=http%3A%2F%2Fwww.linkedin.com%2Fin%2Fakash-ghosh-profile-view&sa=D&sntz=1&usg=AOvVaw2KCjByi0UPDBtndy47_YSe" target="_parent">LinkedIn Profile</a> | 
            🌐 <a href="https://akash-ghosh-portfolio.netlify.app/" target="_parent">Professional Portfolio</a>
        </div>
    </header>

    <div class="summary">
        Versatile professional with a decade of expertise in computer technology and over 8 years of experience in high-end digital media production. Expert in cross-platform system administration (Linux/Windows/Mac) and professional cinematography utilizing DSLR/Mirrorless workflows. Adept at bridging the gap between technical infrastructure and creative execution, specializing in data-driven storytelling and advanced post-production.
    </div>

    <h2>Professional Experience</h2>
    
    <div class="section-item">
        <div class="title-row">
            <span>Lead Creative Technologist & Media Consultant</span>
            <span>2015 – Present</span>
        </div>
        <div class="subtitle-row">
            <span>Freelance / Project Based</span>
            <span>Bengaluru & Pan-India</span>
        </div>
        <ul>
            <li><strong>Media Production (8+ Years):</strong> Directing, shooting, and editing professional-grade video content using industry-leading mirrorless and DSLR systems.</li>
            <li><strong>Post-Production:</strong> Advanced color grading and motion graphics for commercial and cinematic projects using After Effects, Lightroom, and CapCut.</li>
            <li><strong>Tech Solutions (10+ Years):</strong> Providing end-to-end computer hardware/software support and custom OS deployments (Kali, Ubuntu).</li>
            <li><strong>Data Visualization:</strong> Building interactive dashboards and sites using Google Looker Studio and Google Sites for client performance tracking.</li>
        </ul>
    </div>

    <h2>Technical Skills</h2>
    <div class="skills-grid">
        <div class="grid-item">
            <b>Operating Systems</b>
            • Kali Linux (Pen-Testing/Security)<br>
            • Ubuntu / Debian Distributions<br>
            • macOS & Windows Ecosystems<br>
            • System Hardening & Maintenance
        </div>
        <div class="grid-item">
            <b>Media & Creative Suite</b>
            • Filmora & Adobe After Effects<br>
            • Adobe Express & Adobe Lightroom<br>
            • Mobile Suite: CapCut, VN, Snapseed<br>
            • Mirrorless & DSLR Cinematography
        </div>
        <div class="grid-item">
            <b>Data & Programming</b>
            • Languages: Python, Java, CSS<br>
            • Google AI & Looker Studio<br>
            • Google Analytics & SEO Sites<br>
            • MS Office Expert Package
        </div>
    </div>

    <h2>Education & Certifications</h2>
    <div class="section-item">
        <div class="title-row">
            <span>Diploma in Information Technology Application</span>
            <span>Jul 2019</span>
        </div>
        <div class="subtitle-row">Youth Computer Training Centre, WB</div>
    </div>

    <div class="section-item">
        <div class="title-row">
            <span>Microsoft Networking Fundamentals</span>
            <span>May 2019</span>
        </div>
        <div class="subtitle-row">Microsoft Certification</div>
    </div>

    <div class="section-item">
        <div class="title-row">
            <span>Higher Secondary & Secondary Education</span>
            <span>2016 – 2020</span>
        </div>
        <div class="subtitle-row">Visva-Bharati University, West Bengal</div>
    </div>

    <h2>Core Competencies</h2>
    <div class="skills-grid">
        <div class="grid-item">
            <b>Production</b>
            • Storyboarding & Scripting<br>
            • Lighting & Composition<br>
            • Sound Design Integration
        </div>
        <div class="grid-item">
            <b>Technology</b>
            • Network Troubleshooting<br>
            • Hardware Virtualization<br>
            • AI-Driven Content Generation
        </div>
        <div class="grid-item">
            <b>Soft Skills</b>
            • Multilingual Communication<br>
            • Project Management<br>
            • Analytical Problem Solving
        </div>
    </div>

    <footer>
        <span id="current-date"></span>
    </footer>
</div>

<script>
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    document.getElementById('current-date').textContent = today;
</script>

</body>
</html>`;

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.floor(Math.random() * 5) + 2;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[20000] bg-[#020617] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-medical-500/10 blur-[150px] rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[150px] rounded-full" />

      <div className="relative flex flex-col items-center">
        <div className="relative w-32 h-32 mb-12">
          <motion.div 
            animate={{ 
              rotate: [0, 90, 180, 270, 360],
              opacity: [1, 0.5, 1],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-16 h-4 bg-medical-500 rounded-full blur-[1px] shadow-[0_0_20px_rgba(14,165,233,0.8)]" />
            <div className="w-4 h-16 bg-medical-500 rounded-full blur-[1px] shadow-[0_0_20px_rgba(14,165,233,0.8)] absolute" />
          </motion.div>
          <motion.div 
            animate={{ 
              rotate: [360, 270, 180, 90, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-dashed border-amber-500/40 rounded-full scale-[1.4]"
          />
          <motion.div 
            animate={{ scale: [1.2, 1.5, 1.2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 border border-white/10 rounded-full scale-[1.8]"
          />
        </div>
        <div className="text-center">
          <motion.h1 
            initial={{ letterSpacing: "1em", opacity: 0 }}
            animate={{ letterSpacing: "0.4em", opacity: 1 }}
            className="text-white text-2xl font-black uppercase tracking-[0.4em] mb-4"
          >
            AKASH GHOSH
          </motion.h1>
          <div className="flex items-center justify-center gap-3">
            <span className="text-[10px] font-black text-medical-400 uppercase tracking-widest">Clinical</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Creative</span>
          </div>
        </div>
        <div className="mt-16 w-64 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-medical-500 to-amber-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <motion.span className="mt-4 text-[9px] font-mono text-white/30 uppercase tracking-[0.5em]">
          System Initializing {percent}%
        </motion.span>
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </motion.div>
  );
};

const ExperienceCard: React.FC<{ title: string, company: string, period: string, details: string[], index: number }> = ({ title, company, period, details, index }) => {
  const isEven = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50, rotateY: isEven ? 10 : -10 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`flex w-full mb-12 items-center justify-between flex-col md:flex-row ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className="hidden md:block w-5/12" />
      <div className="z-20 flex items-center justify-center w-12 h-12 rounded-full bg-medical-900 border-4 border-medical-500 shadow-[0_0_20px_rgba(14,165,233,0.4)] mb-4 md:mb-0">
        <div className="w-3 h-3 bg-medical-400 rounded-full animate-pulse" />
      </div>
      <div className="w-full md:w-5/12 glass-3d p-8 rounded-[32px] border-white/5 group hover:border-medical-500/30 transition-colors">
        <span className="text-[10px] font-black text-medical-500 uppercase tracking-[0.3em] mb-2 block">{period}</span>
        <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-tighter">{company}</h3>
        <p className="text-medical-400 font-bold text-xs uppercase tracking-widest mb-4">{title}</p>
        <ul className="space-y-2">
          {details.map((d, i) => (
            <li key={i} className="text-slate-400 text-xs flex gap-2">
              <span className="text-medical-500">›</span> {d}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const EducationNode: React.FC<{ year: string, school: string, degree: string, index: number }> = ({ year, school, degree, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex gap-8 items-start relative pb-20 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-3xl bg-medical-900/50 border border-medical-500/30 flex items-center justify-center text-xl shadow-xl z-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-medical-500/10 to-transparent" />
          <span className="relative z-10">🎓</span>
        </div>
      </div>
      <div className="pt-2">
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-1 block">{year}</span>
        <h4 className="text-2xl font-black text-white tracking-tighter uppercase mb-1">{degree}</h4>
        <p className="text-medical-400 font-bold text-xs uppercase tracking-widest">{school}</p>
      </div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isCollabOpen, setIsCollabOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCreativeResumeOpen, setIsCreativeResumeOpen] = useState(false);
  const [showInstruction, setShowInstruction] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const roadmapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: roadmapProgress } = useScroll({ target: roadmapRef, offset: ["start center", "end center"] });
  const pathLength = useSpring(roadmapProgress, { stiffness: 40, damping: 15 });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = (x / rect.width) * 100;
      setSliderPos(Math.min(Math.max(percent, 0), 100));
    }
  }, []);

  useEffect(() => {
    const handleInteraction = () => {
      setShowInstruction(false);
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('mousedown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('wheel', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };

    window.addEventListener('mousemove', handleInteraction);
    window.addEventListener('mousedown', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('wheel', handleInteraction);
    window.addEventListener('keydown', handleInteraction);

    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('mousedown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('wheel', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => isDragging && handleMove(e.clientX);
    const onTouchMove = (e: TouchEvent) => isDragging && handleMove(e.touches[0].clientX);
    const stopDragging = () => setIsDragging(false);
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('mouseup', stopDragging);
      window.addEventListener('touchend', stopDragging);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging, handleMove]);

  const handleResumeView = () => {
    setIsResumeOpen(true);
  };

  const revealVariants: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: 20 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div ref={containerRef} className="relative w-full h-auto md:h-screen md:overflow-hidden bg-[#020617] font-sans">
      <AnimatePresence>{isLoading && <Preloader onComplete={() => setIsLoading(false)} />}</AnimatePresence>
      <SparkleCursor sliderPos={isMobile ? 0 : sliderPos} />
      
      {/* PROFESSIONAL SIDE */}
      <div className="relative md:absolute md:inset-0 z-0 h-auto md:h-full md:w-full md:overflow-y-auto custom-scrollbar px-6 md:px-0">
        <FlameSparkles />
        <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-medical-500 z-[1000] origin-left shadow-[0_0_10px_rgba(14,165,233,0.5)]" style={{ scaleX }} />
        <nav className="fixed top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-[500] px-8 py-4 rounded-full glass-3d flex justify-between items-center">
          <div className="text-xl font-black text-medical-500 tracking-tighter">AKASH<span className="text-white">GHOSH</span></div>
          <MagneticButton onClick={() => setIsCollabOpen(true)}>
            <div className="px-6 py-2.5 bg-medical-500 text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(14,165,233,0.3)]">Connect</div>
          </MagneticButton>
        </nav>

        <div className="pt-32 pb-60 relative min-h-full">
          <section id="home" className="relative min-h-screen flex items-center px-0 md:px-8 md:perspective-container">
            <ECGWaveform />
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-4 mb-10">
                  <span className="w-16 h-[2px] bg-medical-500 shadow-[0_0_10px_rgba(14,165,233,0.8)]"></span>
                  <span className="text-[11px] font-black uppercase tracking-[0.5em] text-medical-400">Smart ICU & Tele-Health Specialist</span>
                </div>
                <h1 className="text-4xl md:text-8xl md:lg:text-[9rem] font-black text-white leading-[0.75] tracking-tighter mb-12 select-none">
                  AKASH <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-medical-400 to-white">GHOSH</span> <br />
                  <span className="text-white/20 text-3xl md:text-5xl tracking-[0.2em] block mt-4 uppercase">VIRTUAL CARE</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-400 max-w-lg mb-14 font-medium leading-relaxed">
                  Pioneering high-acuity remote patient monitoring and clinical education through advanced Tele-ICU systems.
                </p>
                <div className="flex flex-wrap gap-8 md:gap-12 items-center">
                  <div className="flex flex-col items-center w-full sm:w-auto">
                    <div className="relative group/bio w-full">
                      <MagneticButton onClick={handleResumeView} className="w-full">
                        <button className="w-full md:px-12 py-6 glass-3d text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-2xl hover:bg-medical-500/20 transition-all border-medical-500/30 flex items-center justify-center gap-3 group">
                          <span className="group-hover:translate-x-1 transition-transform">Bio</span>
                          <span className="text-medical-500">→</span>
                        </button>
                      </MagneticButton>
                      
                      <motion.div 
                        initial={{ y: 20, opacity: 0, scale: 0.9 }}
                        animate={{ y: [0, -4, 0], opacity: 1, scale: 1 }}
                        transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" }, default: { duration: 0.8, delay: 0.5 } }}
                        className="hidden md:block absolute top-full left-1/2 -translate-x-1/2 mt-5 z-20 pointer-events-none w-max"
                      >
                        <div className="relative">
                          <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-medical-600 rotate-45 z-[21] shadow-[-2px_-2px_5px_rgba(14,165,233,0.1)] border-l border-t border-medical-500/20" />
                          <div className="px-6 py-3.5 glass-3d bg-medical-900/95 border border-medical-500/40 rounded-full shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8),0_0_20px_rgba(14,165,233,0.2)] flex items-center gap-3">
                             <motion.div 
                               animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                               transition={{ duration: 1.5, repeat: Infinity }}
                               className="w-2.5 h-2.5 rounded-full bg-medical-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                             />
                             <span className="text-[10px] font-black text-white uppercase tracking-[0.25em] whitespace-nowrap">
                               Click to view CV
                             </span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 group pt-2.5">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full glass-3d flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(14,165,233,0.2)]">
                      <span className="text-medical-500 text-lg">●</span>
                    </div>
                    <div>
                       <span className="text-[10px] font-black text-white uppercase tracking-widest block">Operational</span>
                       <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Remote Node Active</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              <div className="relative">
                <TiltCard className="aspect-square max-w-sm md:max-w-none mx-auto">
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 md:p-12 relative group">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute w-48 h-48 md:w-64 md:h-64 border border-dashed border-medical-400/40 rounded-full" />
                    <div className="relative z-10 w-40 h-40 md:w-52 md:h-52 md:w-56 md:h-56 mb-10 flex items-center justify-center">
                       <div className="absolute inset-0 bg-medical-500/30 blur-[40px] rounded-full scale-110" />
                       <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-medical-400/40 shadow-[0_0_50px_rgba(14,165,233,0.4)] bg-medical-900 md:animate-float-3d">
                          <img src="https://drive.google.com/thumbnail?id=1X7t9cA4TrA6FC1qk8MmNr9W9LewW9bUJ&sz=w1000" alt="Akash Ghosh" className="w-full h-full object-cover" />
                       </div>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-black text-white mb-3 uppercase tracking-tighter select-none">AKASH</h3>
                    <p className="text-medical-400 font-bold uppercase tracking-[0.2em] text-[10px] md:text-[11px] text-center max-w-[200px]">RN | TELE-ICU | INDIA</p>
                  </div>
                </TiltCard>
              </div>
            </div>
          </section>

          <section id="experience" className="py-20 md:py-40 px-0 md:px-8 relative overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
              <motion.div variants={revealVariants} initial="hidden" whileInView="visible" className="mb-12 md:mb-24">
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">Clinical Evolution</h2>
                <p className="text-medical-500 uppercase tracking-[0.5em] text-[11px] font-black">Professional Trajectory</p>
              </motion.div>
              <div className="relative mt-20">
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
                {[
                  { company: "Cloudphysician Healthcare", title: "Smart ICU RN | TELE ICU RN", period: "Dec 2024 – Present", details: ["Advanced remote monitoring", "Medication compliance", "AI Taskforce Integration"] },
                  { company: "Narayana Health", title: "PICU Staff Nurse", period: "Mar 2024 – Dec 2024", details: ["Pediatric intensive care", "Team collaboration"] },
                  { company: "Internships", title: "Clinical Exposure", period: "2022 – 2023", details: ["ICU Rotations", "NIMHANS residency"] }
                ].map((exp, i) => <ExperienceCard key={i} {...exp} index={i} />)}
              </div>
            </div>
          </section>

          <section id="education" className="py-20 md:py-40 px-0 md:px-8 relative bg-black/40">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-start">
              <div className="lg:w-1/3 lg:sticky lg:top-40">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
                  <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">Academic Foundation</h2>
                  <p className="text-medical-500 uppercase tracking-[0.5em] text-[11px] font-black mb-8">Knowledge Roadmap</p>
                </motion.div>
              </div>
              <div ref={roadmapRef} className="lg:w-2/3 relative pl-4 md:pl-0">
                <div className="absolute left-8 md:left-8 top-8 bottom-8 w-[2px] bg-white/5">
                  <motion.div style={{ height: useTransform(pathLength, [0, 1], ["0%", "100%"]) }} className="w-full bg-medical-500 shadow-[0_0_15px_rgba(14,165,233,1)]" />
                </div>
                <div className="space-y-4">
                  {[
                    { year: "2020 – 2024", school: "Narayana School of Nursing", degree: "General Nursing & Midwifery" },
                    { year: "2016 – 2020", school: "Visva-Bharati University", degree: "Higher Secondary" }
                  ].map((edu, i) => <EducationNode key={i} {...edu} index={i} />)}
                </div>
              </div>
            </div>
          </section>

          <section id="credentials" className="py-20 md:py-40 px-0 md:px-8 relative overflow-hidden">
            <div className="max-w-7xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-12 md:mb-24">Verification Layer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                {[
                  { label: "NUID Registry", val: AKASH_INFO.nuid, sub: "KA1388241" },
                  { label: "State Registration", val: AKASH_INFO.regNumber, sub: "Verified #313460" }
                ].map((card, i) => (
                  <TiltCard key={i} className="h-64 md:h-80 text-left">
                    <div className="p-10 md:p-16 h-full flex flex-col justify-center">
                      <p className="text-[10px] md:text-[11px] font-black text-medical-500 uppercase tracking-[0.5em] mb-6">{card.label}</p>
                      <h4 className="text-4xl md:text-7xl font-black text-white mb-3 tracking-tighter leading-none">{card.val}</h4>
                      <p className="text-slate-500 font-bold tracking-[0.2em] uppercase text-[10px]">{card.sub}</p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </div>
          </section>

          <footer className="relative md:absolute bottom-0 left-0 right-0 py-16 border-t border-white/5 text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-medical-500/40">
              © 2026 <span className="text-medical-500">Akash Ghosh</span> PROFESSIONAL PORTFOLIO
            </p>
          </footer>
        </div>
      </div>

      {/* CREATIVE SIDE */}
      <div 
        className="relative md:absolute md:inset-0 z-10 h-auto md:h-full md:w-full md:pointer-events-none transition-all duration-300 md:overflow-hidden px-6 md:px-0" 
        style={isMobile ? {} : { clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <div className="w-full h-full bg-[#0a0501] md:overflow-y-auto custom-scrollbar md:pointer-events-auto relative">
          <CreativeSparkles />
          <nav className="fixed md:fixed top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-[500] px-8 py-4 rounded-full glass-3d flex justify-between items-center border-amber-500/20">
            <div className="text-xl font-black text-amber-500 tracking-tighter">AKASH<span className="text-white">GHOSH</span></div>
            <div className="flex gap-4">
              <MagneticButton onClick={() => setIsCreativeResumeOpen(true)}>
                <div className="px-4 md:px-6 py-2.5 glass-3d text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] border-amber-500/30 hover:bg-amber-500/10 transition-all shadow-[0_0_20px_rgba(245,158,11,0.1)]">CV</div>
              </MagneticButton>
              <MagneticButton onClick={() => setIsCollabOpen(true)}>
                <div className="px-4 md:px-6 py-2.5 bg-amber-600 text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(245,158,11,0.3)]">Collab</div>
              </MagneticButton>
            </div>
          </nav>
          <div className="pt-32 pb-40 relative min-h-full">
            <section className="px-0 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}>
                <h1 className="text-4xl md:text-7xl md:lg:text-[8rem] font-black text-white leading-[0.85] tracking-tighter mb-12 uppercase">Light <br /><span className="text-amber-500">& Motion</span></h1>
                <p className="text-lg md:text-xl text-amber-50/40 max-w-lg mb-14 italic border-l-2 border-amber-500/30 pl-6">"Photography is the story I fail to put into words."</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                   {[{val: "3000+", label: "Followers"}, {val: "700+", label: "Subscribers"}, {val: "8 Years", label: "Learning"}].map(stat => (
                     <div key={stat.label} className="p-6 glass-3d rounded-[30px] border-amber-500/10 text-center">
                       <span className="text-2xl md:text-3xl font-black text-white block">{stat.val}</span>
                       <span className="text-[9px] font-bold text-amber-500 uppercase tracking-[0.2em]">{stat.label}</span>
                     </div>
                   ))}
                </div>
              </motion.div>
              <div className="flex flex-col items-center">
                <MirrorlessCamera />
              </div>
            </section>
            <CinematicShowcase />
            <PhotographyGallery />
            <footer className="relative md:absolute bottom-0 left-0 right-0 py-16 border-t border-white/5 text-center">
              <p className="text-[9px] font-black uppercase tracking-[0.4em] text-amber-500/40">© 2026 <span className="text-amber-500">Akash Ghosh</span> CREATIVE PORTFOLIO</p>
            </footer>
          </div>
        </div>
      </div>

      {/* SLIDER HANDLE */}
      <div className="hidden md:block absolute top-0 bottom-0 z-[100] w-[2px] pointer-events-none" style={{ left: `${sliderPos}%` }}>
        <div className="absolute inset-y-0 -left-[1px] w-[2px] bg-white shadow-[0_0_20px_white]" />
        
        {/* Side Labels: Creative & Professional */}
        <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between items-center pointer-events-none whitespace-nowrap">
           <div className="absolute right-[calc(100%+2.5rem)] flex flex-col items-end">
              <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.6em] drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]">Creative</span>
           </div>
           <div className="absolute left-[calc(100%+2.5rem)] flex flex-col items-start">
              <span className="text-[10px] font-black text-medical-400 uppercase tracking-[0.6em] drop-shadow-[0_0_15px_rgba(14,165,233,0.6)]">Professional</span>
           </div>
        </div>

        <div className="absolute top-1/2 -left-8 -right-8 h-16 flex items-center justify-center cursor-col-resize pointer-events-auto" onMouseDown={() => setIsDragging(true)} onTouchStart={() => setIsDragging(true)}>
          <motion.div animate={{ scale: isDragging ? 1.3 : 1 }} className={`w-14 h-14 rounded-full border-2 border-white/60 backdrop-blur-3xl shadow-2xl flex items-center justify-center ${sliderPos > 50 ? 'bg-amber-600' : 'bg-medical-500'}`}>
            <div className="flex gap-1"><div className="w-1 h-4 bg-white/90 rounded-full" /><div className="w-1 h-4 bg-white/90 rounded-full" /></div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showInstruction && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-full flex justify-center px-4"
          >
            <div className="px-5 py-2.5 glass-3d rounded-full border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex items-center gap-2.5 bg-medical-900/40 backdrop-blur-2xl">
              <div className="flex gap-1">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-medical-400" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }} 
                  transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  className="w-1.5 h-1.5 rounded-full bg-amber-500" 
                />
              </div>
              <span className="text-[8px] md:text-[9px] font-black text-white/80 uppercase tracking-[0.2em] whitespace-nowrap">
                {isMobile ? "Scroll to view both portfolios" : "Slide the bar to view portfolio"}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODALS */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-xl" 
            onClick={() => setIsResumeOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="glass-3d w-full max-w-5xl h-[90vh] rounded-[32px] md:rounded-[40px] relative overflow-hidden flex flex-col border-white/10" 
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 md:px-10 py-6 border-b border-white/5 bg-white/5">
                <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-[0.2em]">Clinical <span className="text-medical-400">Archive</span></h3>
                <button 
                  onClick={() => setIsResumeOpen(false)} 
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all border border-white/10"
                >
                  ✕
                </button>
              </div>
              <div className="flex-grow overflow-hidden p-4 md:p-10">
                <iframe 
                  srcDoc={RESUME_HTML} 
                  className="w-full h-full rounded-2xl border-none shadow-2xl bg-white"
                  title="Akash Ghosh Resume"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCreativeResumeOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-xl" 
            onClick={() => setIsCreativeResumeOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="glass-3d w-full max-w-5xl h-[90vh] rounded-[32px] md:rounded-[40px] relative overflow-hidden flex flex-col border-amber-500/20" 
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 md:px-10 py-6 border-b border-white/5 bg-white/5">
                <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-[0.2em]">Creative <span className="text-amber-500">Archive</span></h3>
                <button 
                  onClick={() => setIsCreativeResumeOpen(false)} 
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all border border-white/10"
                >
                  ✕
                </button>
              </div>
              <div className="flex-grow overflow-hidden p-4 md:p-10">
                <iframe 
                  srcDoc={CREATIVE_RESUME_HTML} 
                  className="w-full h-full rounded-2xl border-none shadow-2xl bg-white"
                  title="Akash Ghosh Creative Resume"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCollabOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md" onClick={() => setIsCollabOpen(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="glass-3d w-full max-w-2xl p-8 md:p-16 rounded-[32px] md:rounded-[40px] relative text-center" onClick={e => e.stopPropagation()}>
              <button onClick={() => setIsCollabOpen(false)} className="absolute top-8 right-8 text-white/40 hover:text-white">✕</button>
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase mb-12">Connect <span className="text-amber-500">with me</span></h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SOCIAL_LINKS.map(link => (
                  <MagneticButton key={link.name} href={link.url}>
                    <div className="p-4 md:p-6 glass-3d rounded-2xl flex items-center gap-5 group border-white/5">
                      <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl ${link.color} flex items-center justify-center text-xl md:text-2xl`}>{link.icon}</div>
                      <span className="text-white font-black uppercase text-[10px] md:text-[11px] tracking-[0.2em]">{link.name}</span>
                    </div>
                  </MagneticButton>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;