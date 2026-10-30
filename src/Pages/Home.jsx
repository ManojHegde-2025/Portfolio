import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  ArrowRight,
  ArrowUp,
  ExternalLink, 
  Terminal, 
  Database, 
  Server, 
  Layers, 
  Code2, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Download, 
  X, 
  Menu, 
  Plane, 
  Utensils, 
  Sprout, 
  ShieldCheck, 
  Zap,
  Video,
  ChevronDown,
  Globe,
  Sliders,
  Workflow,
  Send,
  MessageSquare,
  Table,
  User,
  Bot,
  ClipboardList
} from 'lucide-react';

// Screenshot imports
import pilotPortalImg from '../assets/project-pilot-portal.png';
import smartMessImg from '../assets/project-smart-mess.png';
import rajyaKrishiImg from '../assets/project-rajya-krishi.png';

// Custom SVG Brand Icons
const GithubIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 20, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// ─── REUSABLE SCROLL REVEAL COMPONENT ───
function Reveal({ children, className = "", delay = 0, direction = "up" }) {
  const [ref, setRef] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    // Immediately mark visible if already within viewport
    const rect = ref.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  const getTransform = () => {
    if (direction === "up") return isVisible ? "translate-y-0" : "translate-y-7";
    if (direction === "down") return isVisible ? "translate-y-0" : "-translate-y-7";
    if (direction === "left") return isVisible ? "translate-x-0" : "translate-x-7";
    if (direction === "right") return isVisible ? "translate-x-0" : "-translate-x-7";
    return "";
  };

  return (
    <div
      ref={setRef}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "opacity-100 blur-0" : "opacity-0 blur-[1.5px]"
      } ${getTransform()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const modalBodyRef = useRef(null);
  const resumeBodyRef = useRef(null);

  // Reset modal scroll to top whenever opened
  useEffect(() => {
    if (activeProjectModal && modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [activeProjectModal]);

  useEffect(() => {
    if (resumeModalOpen && resumeBodyRef.current) {
      resumeBodyRef.current.scrollTop = 0;
    }
  }, [resumeModalOpen]);

  // Scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section spy for navigation
  useEffect(() => {
    const sectionIds = ['about', 'projects', 'automation', 'skills', 'experience', 'contact'];
    
    const handleActiveSpy = () => {
      const scrollPosition = window.scrollY + 220;
      
      if (window.scrollY < 200) {
        setActiveSection('hero');
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleActiveSpy, { passive: true });
    handleActiveSpy();
    return () => window.removeEventListener('scroll', handleActiveSpy);
  }, []);

  // Lock scroll when modal is open & listen for ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProjectModal(null);
        setResumeModalOpen(false);
      }
    };

    if (activeProjectModal || resumeModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProjectModal, resumeModalOpen]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('manojhegde198@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Featured projects detailed data
  const flagshipProjects = [
    {
      id: 'pilot-portal',
      number: '01',
      title: 'AeroClub Flight Management System',
      badge: 'Project 01 · Full-Stack Web Application',
      category: 'Full-Stack Web Application',
      isFlagshipPrimary: true,
      tagline: 'A flight management application developed for AeroClub Nitte to maintain pilot flight records, battery information, and flight logs digitally.',
      problem: 'Flight records at AeroClub Nitte were previously kept manually using paper logs, spreadsheets, and WhatsApp messages. This made it difficult to keep track of flight hours and check battery usage accurately.',
      solution: 'I developed a full-stack flight management web application for the club. It gives authorized pilots a simple dashboard to log flight runs, record wind conditions, track battery health, and automatically sync data to Google Sheets while generating flight debrief messages for WhatsApp.',
      features: [
        'Pilot and co-pilot flight logging',
        'Battery information and cycle tracking',
        'Flight-hour records per aircraft',
        'Wind and weather condition details',
        'Google Sheets integration for data records',
        'WhatsApp message generation for team updates'
      ],
      techStack: [
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT Auth',
        'Google Sheets API'
      ],
      contribution: 'Independently developed this project while learning the MERN stack. I built the React frontend, set up the Express backend and MongoDB database, and connected them together. I used AI assistance to implement the Google Sheets API and WhatsApp message generation.',
      status: 'Live MVP',
      liveUrl: 'https://aeroclub-nitte-pilot-portal.vercel.app/',
      frontendRepo: 'https://github.com/ManojHegde-2025/Pilot-Portal-Frontend',
      backendRepo: 'https://github.com/ManojHegde-2025/Pilot-Portal-Backend',
      image: pilotPortalImg,
      accentColor: 'from-orange-500/25 via-amber-500/10 to-transparent'
    },
    {
      id: 'smart-mess',
      number: '02',
      title: 'Smart Mess',
      badge: 'Project 02 · Full-Stack Group Project',
      category: 'Full-Stack Web Application',
      isFlagshipPrimary: false,
      tagline: 'A campus dining management system with QR attendance validation and meal demand forecasting.',
      problem: 'Hostel mess operations faced issues with paper meal coupons, long queues, manual student balance tracking, and food waste caused by cooking estimates.',
      solution: 'A collaborative group project that created a digital mess management system. It provides student and manager portals, fast QR code attendance validation with short-lived tokens, an account balance ledger, and machine learning meal demand forecasting.',
      features: [
        'Student account portal and manager counter dashboard',
        'Dynamic QR meal validation with short-lived tokens',
        'Student balance ledger and transaction records',
        'Duplicate scan prevention at food counters',
        'Meal demand forecasting with machine learning',
        'Interactive demo mode and PostgreSQL backend mode'
      ],
      techStack: [
        'Next.js',
        'React',
        'FastAPI',
        'Python',
        'PostgreSQL',
        'Scikit-learn',
        'QR Validation'
      ],
      contribution: 'Collaborative group project. I was initially responsible for backend development, where the implementation was generated using Antigravity based on prompts. I also worked on fixing frontend-backend integration issues, testing application features, and deploying to Vercel.',
      status: 'Live MVP ',
      liveUrl: 'https://smart-mess-psi.vercel.app/',
      githubRepo: 'https://github.com/ManojHegde-2025/smart-mess',
      image: smartMessImg,
      accentColor: 'from-amber-500/20 via-orange-600/10 to-transparent'
    },
    {
      id: 'rajya-krishi',
      number: '03',
      title: 'Rajya Krishi Banda',
      badge: 'Project 03 · DevHack 2026 Selection Project',
      category: 'Full-Stack Web Application',
      isFlagshipPrimary: false,
      tagline: 'A direct agricultural marketplace connecting local farmers with commercial buyers in coastal Karnataka.',
      problem: 'Farmers in coastal Karnataka often rely on multiple middlemen to sell their crops, leading to lower prices, lack of clear benchmark pricing, and delayed payments.',
      solution: 'An individual project developed for the DevHack 2026 hackathon selection round. It provides a direct digital marketplace where local farmers can list regional crops (Arecanut, Coconut, Rice, Cashew), check reference market prices, and negotiate counteroffers directly with verified buyers.',
      features: [
        'Farmer and commercial buyer accounts',
        'Crop listings for Arecanut, Coconut, Rice, and Cashew',
        'Benchmark market prices for regional crops',
        'Direct buyer counteroffers and price negotiation',
        'Crop inventory and order tracking',
        'User authentication and database transactions'
      ],
      techStack: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'FastAPI',
        'Python',
        'PostgreSQL',
        'SQLAlchemy'
      ],
      contribution: 'Individual project developed for the DevHack 2026 selection round. I independently drove its development using Antigravity through detailed prompts, working across the entire application including the React frontend, FastAPI backend endpoints, PostgreSQL database schema, and deployment.',
      status: 'Live  MVP',
      liveUrl: 'https://rajya-krishi-banda.vercel.app/',
      githubRepo: 'https://github.com/ManojHegde-2025/Farmer-Direct',
      image: rajyaKrishiImg,
      accentColor: 'from-orange-500/20 via-amber-500/10 to-transparent'
    }
  ];

  // Automation & Integrations Projects
  const automationProjects = [
    {
      id: 'expense-tracker',
      number: '01',
      title: 'Expense Tracker Automation',
      category: 'Make.com · Webhook Automation',
      description: 'An automated expense-tracking workflow that connects Telegram with Google Sheets to simplify personal expense recording.',
      problem: 'Recording daily expenses manually into spreadsheets takes effort and is easy to forget. Sending expenses directly from a chat app makes tracking simpler.',
      solution: 'Created an automated workflow connecting Telegram to Google Sheets using Make.com. Whenever a message is sent to the Telegram bot, the data is automatically extracted, categorized, and added to Google Sheets.',
      features: [
        'Telegram bot message listener',
        'Automated data extraction in Make.com',
        'Direct row insertion into Google Sheets',
        'Categorized daily expense logging'
      ],
      tech: ['Make.com', 'Google Sheets', 'Telegram Bot'],
      contribution: 'Configured a Telegram bot with webhooks, built scenario routing in Make.com, and mapped categorized transaction data into a Google Sheets ledger.',
      nodes: [
        { label: 'Telegram', sub: 'Bot Message', icon: <Send size={15} className="text-orange-400" /> },
        { label: 'Make.com', sub: 'Scenario Logic', icon: <Zap size={15} className="text-orange-400" /> },
        { label: 'Google Sheets', sub: 'Expense Ledger', icon: <Table size={15} className="text-orange-400" /> }
      ]
    },
    {
      id: 'restaurant-chatbot',
      number: '02',
      title: 'Restaurant AI Chatbot',
      category: 'Docker · Workflow Automation',
      description: 'An automated customer inquiry chatbot configured and run locally using n8n and Docker to handle restaurant questions and menu information.',
      problem: 'Handling repetitive customer questions about menus, open hours, and bookings takes staff time and can lead to slow replies.',
      solution: 'Set up an automated restaurant chatbot by running the required application locally using Docker. Configured workflow nodes to process customer inquiries and provide structured AI-assisted answers.',
      features: [
        'Local application container using Docker',
        'Manually configured conversational workflow nodes',
        'Automated customer inquiry handling',
        'Structured responses for restaurant visitors'
      ],
      tech: ['n8n','Docker', 'AI / LLM Integration', 'Workflow Automation'],
      contribution: 'Ran the application locally using Docker, manually configured and connected workflow nodes, and routed customer questions into automated AI-assisted responses using n8n.',
      nodes: [
        { label: 'Customer', sub: 'Chat Inquiry', icon: <User size={15} className="text-orange-400" /> },
        { label: 'Chatbot', sub: 'Docker App', icon: <Bot size={15} className="text-orange-400" /> },
        { label: 'AI Processing', sub: 'Workflow Node', icon: <Sparkles size={15} className="text-orange-400" /> },
        { label: 'Response', sub: 'Automated Reply', icon: <CheckCircle2 size={15} className="text-orange-400" /> }
      ]
    },
    {
      id: 'automated-registration',
      number: '03',
      title: 'Automated Registration System',
      category: 'Google Apps Script · Serverless Automation',
      description: 'An automated system that processes registration forms, updates Google Sheets records, supports payment verification, and sends confirmation emails with PDF passes. Used for AeroClub registrations and the RC Aeromodelling Workshop.',
      problem: 'Managing event and workshop registrations manually in spreadsheets and sending confirmation emails by hand required hours of repetitive work.',
      solution: 'Wrote an automated Google Apps Script pipeline connecting Google Forms, Google Sheets, Google Drive, and Gmail. It logs submissions, allows payment status updates, dynamically creates PDF passes, and emails participants.',
      features: [
        'Automated form submission processing',
        'Google Sheets record synchronization',
        'Payment status verification check',
        'Dynamic PDF pass generation in Google Drive',
        'Automated confirmation email delivery with Gmail'
      ],
      tech: ['Google Apps Script', 'Google Sheets', 'Gmail', 'Google Drive'],
      contribution: 'Wrote Google Apps Script triggers to process form submissions, optimized spreadsheet operations, generated dynamic PDF passes in Google Drive, and automated confirmation emails with Gmail.',
      caseStudyLink: '/case-study/club-automation',
      nodes: [
        { label: 'Registration Form', sub: 'Participant Input', icon: <ClipboardList size={15} className="text-orange-400" /> },
        { label: 'Google Apps Script', sub: 'Trigger Logic', icon: <Terminal size={15} className="text-orange-400" /> },
        { label: 'Google Sheets', sub: 'Records Sync', icon: <Table size={15} className="text-orange-400" /> },
        { label: 'Payment Verification', sub: 'Status Check', icon: <ShieldCheck size={15} className="text-orange-400" /> },
        { label: 'Confirmation Email', sub: 'Pass Dispatch', icon: <Mail size={15} className="text-orange-400" /> }
      ]
    }
  ];

  // Skills
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Code2 className="text-orange-400" size={20} />,
      description: 'Building responsive, accessible user interfaces.',
      skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Tailwind CSS']
    },
    {
      title: 'Backend Development',
      icon: <Server className="text-orange-400" size={20} />,
      description: 'Writing RESTful APIs and backend business logic.',
      skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'RESTful APIs']
    },
    {
      title: 'Databases & Storage',
      icon: <Database className="text-orange-400" size={20} />,
      description: 'Database schema design and queries.',
      skills: ['MongoDB', 'Mongoose', 'PostgreSQL', 'SQLAlchemy']
    },
    {
      title: 'Automation & Integration',
      icon: <Workflow className="text-orange-400" size={20} />,
      description: 'Connecting tools, automating workflows, and running local services.',
      skills: ['n8n', 'Make.com', 'Docker', 'Google Apps Script']
    },
    {
      title: 'Tools & Platforms',
      icon: <Sliders className="text-orange-400" size={20} />,
      description: 'Development environment, version control, and cloud hosting.',
      skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Antigravity (AI Assistant)']
    },
    {
      title: 'Development Practices',
      icon: <ShieldCheck className="text-orange-400" size={20} />,
      description: 'Authentication, API integration, and AI-assisted workflows.',
      skills: ['JWT Authentication', 'Password Hashing (Argon2 / bcrypt)', 'API Integration', 'AI-Assisted Development']
    }
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans antialiased relative selection:bg-orange-500/30 selection:text-orange-200 overflow-x-hidden w-full max-w-[100vw]">
      
      {/* ─── ATMOSPHERIC BACKGROUND LIGHTING (PERFORMANCE-OPTIMIZED GPU DRIFT) ─── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden w-full max-w-[100vw]">
        {/* Top ambient orange glow with gentle float */}
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-full max-w-[1100px] h-[600px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,85,0,0.14),rgba(255,85,0,0.03)_55%,transparent_80%)] animate-ambient-drift"></div>
        {/* Subtle mid atmospheric glow */}
        <div className="absolute top-[35%] right-0 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(255,85,0,0.06),transparent_70%)] animate-ambient-drift-slow"></div>
        {/* Bottom subtle glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,85,0,0.1),transparent_75%)]"></div>
        {/* Subtle background grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60"></div>
      </div>

      {/* ─── NAVIGATION BAR ─── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        scrolled 
          ? 'bg-[#09090c]/90 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3' 
          : 'bg-transparent py-4 sm:py-5'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex justify-between items-center w-full">
          
          {/* Brand Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 group cursor-pointer text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-mono font-bold text-sm group-hover:bg-orange-500 group-hover:text-black transition-all">
              /
            </div>
            <div>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors">
                Manoj Hegde
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links with Active Indicator */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button 
              onClick={() => scrollToSection('about')} 
              className={`transition-all cursor-pointer relative py-1 ${
                activeSection === 'about' ? 'text-orange-400 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              About
              {activeSection === 'about' && (
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-orange-500 rounded-full shadow-[0_0_8px_rgba(255,85,0,0.8)]" />
              )}
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className={`transition-all cursor-pointer relative py-1 ${
                activeSection === 'projects' ? 'text-orange-400 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Featured Projects
              {activeSection === 'projects' && (
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-orange-500 rounded-full shadow-[0_0_8px_rgba(255,85,0,0.8)]" />
              )}
            </button>
            <button 
              onClick={() => scrollToSection('automation')} 
              className={`transition-all cursor-pointer relative py-1 ${
                activeSection === 'automation' ? 'text-orange-400 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Automation & Integrations
              {activeSection === 'automation' && (
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-orange-500 rounded-full shadow-[0_0_8px_rgba(255,85,0,0.8)]" />
              )}
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              className={`transition-all cursor-pointer relative py-1 ${
                activeSection === 'skills' ? 'text-orange-400 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Skills
              {activeSection === 'skills' && (
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-orange-500 rounded-full shadow-[0_0_8px_rgba(255,85,0,0.8)]" />
              )}
            </button>
            <button 
              onClick={() => scrollToSection('experience')} 
              className={`transition-all cursor-pointer relative py-1 ${
                activeSection === 'experience' ? 'text-orange-400 font-semibold' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Experience
              {activeSection === 'experience' && (
                <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-orange-500 rounded-full shadow-[0_0_8px_rgba(255,85,0,0.8)]" />
              )}
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setResumeModalOpen(true)}
              className="px-4 py-2 text-xs font-semibold tracking-wide text-zinc-300 hover:text-white bg-[#121217] hover:bg-[#191920] border border-white/[0.08] hover:border-orange-500/40 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
            >
              <FileText size={14} className="text-orange-400" />
              Resume
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 text-xs font-bold tracking-wide text-black bg-orange-500 hover:bg-orange-400 shadow-[0_0_20px_rgba(255,85,0,0.3)] rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
            >
              Get in Touch
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 text-zinc-400 hover:text-white hover:bg-white/[0.05] rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu with Smooth Transitions */}
        <div className={`md:hidden transition-all duration-300 ease-out overflow-hidden ${
          mobileMenuOpen ? 'max-h-[450px] opacity-100 border-b border-white/[0.08]' : 'max-h-0 opacity-0'
        } bg-[#0d0d12]/98 backdrop-blur-xl px-6 py-4 space-y-3`}>
          <button 
            onClick={() => scrollToSection('about')} 
            className={`block w-full text-left py-2 text-base font-medium transition-colors ${
              activeSection === 'about' ? 'text-orange-400 font-semibold' : 'text-zinc-300 hover:text-orange-400'
            }`}
          >
            About Me
          </button>
          <button 
            onClick={() => scrollToSection('projects')} 
            className={`block w-full text-left py-2 text-base font-medium transition-colors ${
              activeSection === 'projects' ? 'text-orange-400 font-semibold' : 'text-zinc-300 hover:text-orange-400'
            }`}
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('automation')} 
            className={`block w-full text-left py-2 text-base font-medium transition-colors ${
              activeSection === 'automation' ? 'text-orange-400 font-semibold' : 'text-zinc-300 hover:text-orange-400'
            }`}
          >
            Automation & Integrations
          </button>
          <button 
            onClick={() => scrollToSection('skills')} 
            className={`block w-full text-left py-2 text-base font-medium transition-colors ${
              activeSection === 'skills' ? 'text-orange-400 font-semibold' : 'text-zinc-300 hover:text-orange-400'
            }`}
          >
            Technical Skills
          </button>
          <button 
            onClick={() => scrollToSection('experience')} 
            className={`block w-full text-left py-2 text-base font-medium transition-colors ${
              activeSection === 'experience' ? 'text-orange-400 font-semibold' : 'text-zinc-300 hover:text-orange-400'
            }`}
          >
            Experience & Activities
          </button>
          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); setResumeModalOpen(true); }}
              className="w-full py-2.5 text-center text-sm font-semibold text-zinc-200 bg-[#14141a] border border-white/[0.08] rounded-lg cursor-pointer"
            >
              View Resume
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full py-2.5 text-center text-sm font-bold text-black bg-orange-500 rounded-lg shadow-[0_0_20px_rgba(255,85,0,0.3)] cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </nav>

      {/* ─── HERO SECTION ─── */}
      <section id="hero" className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 w-full max-w-full">
        <div className="max-w-6xl mx-auto w-full">
          
          {/* Eyebrow Pill */}
          <Reveal delay={60}>
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-8 shadow-[0_0_15px_rgba(255,85,0,0.15)] max-w-full">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shrink-0"></span>
              <span className="sm:hidden">CSE Undergrad · Aspiring SWE</span>
              <span className="hidden sm:inline">B.Tech CSE Undergraduate</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Headline and CTAs */}
            <div className="lg:col-span-8 min-w-0 w-full">
              <Reveal delay={140}>
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] break-words">
                  Building software that <br />
                  <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                    solves real problems.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <p className="text-sm sm:text-base md:text-lg text-zinc-300 max-w-2xl mb-8 leading-relaxed font-normal">
                  I’m Manoj, a Computer Science student and aspiring software engineer interested in full-stack development, building practical applications, and exploring emerging technologies.
                </p>
              </Reveal>

              {/* Action Buttons */}
              <Reveal delay={300}>
                <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8">
                  <button 
                    onClick={() => scrollToSection('projects')}
                    className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_30px_rgba(255,85,0,0.35)] transition-all flex items-center gap-2 group cursor-pointer"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button 
                    onClick={() => setResumeModalOpen(true)}
                    className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-sm tracking-wide bg-[#111116] hover:bg-[#16161d] text-zinc-200 hover:text-white border border-white/[0.08] hover:border-orange-500/40 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <FileText size={15} className="text-orange-400" />
                    <span>View Resume</span>
                  </button>
                </div>
              </Reveal>

              {/* Social Profiles row */}
              <Reveal delay={380}>
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-mono text-zinc-400">
                  <span className="text-zinc-500">PROFILES:</span>
                  <a 
                    href="https://github.com/ManojHegde-2025" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/50 hover:text-orange-300 transition-all"
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/manoj-m-hegde-3a21a0373/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/50 hover:text-orange-300 transition-all"
                  >
                    <LinkedinIcon size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href="https://www.instagram.com/manoj_hegde__?igsh=Mmxpb2JybTJra3ln" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/50 hover:text-orange-300 transition-all"
                  >
                    <InstagramIcon size={14} />
                    <span>Instagram</span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Subtle Development Telemetry Element */}
            <div className="lg:col-span-4 w-full min-w-0">
              <Reveal delay={280} direction="left" className="w-full min-w-0">
                <div className="relative rounded-2xl bg-[#0c0c11] border border-white/[0.08] p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-sm overflow-hidden group hover:border-orange-500/30 transition-all w-full min-w-0">
                  {/* Glow corner */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none"></div>

                  {/* Terminal Header */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.06] mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70"></span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">developer_environment.ts</span>
                  </div>

                  {/* Telemetry Body */}
                  <div className="space-y-3 font-mono text-xs text-zinc-400 break-words">
                    <div className="flex items-start gap-2">
                      <span className="text-orange-500">$</span>
                      <span className="text-zinc-200">who am i ?</span>
                    </div>
                    <div className="pl-4 text-orange-400/90">
                      Manoj Hegde <span className="text-zinc-500"></span>
                    </div>

                    <div className="flex items-start gap-2 pt-2">
                      <span className="text-orange-500">$</span>
                      <span className="text-zinc-200">active_stack --summary</span>
                    </div>
                    <div className="pl-4 space-y-1 text-[11px] text-zinc-400">
                      <div><span className="text-zinc-500">frontend:</span> React, TypeScript, Tailwind CSS</div>
                      <div><span className="text-zinc-500">backend:</span> Node.js, Express, FastAPI</div>
                      <div><span className="text-zinc-500">database:</span> PostgreSQL, MongoDB</div>
                      <div><span className="text-zinc-500">focus:</span> Problem Solving & Full-Stack Development</div>
                    </div>

                    <div className="flex items-start gap-2 pt-2">
                      <span className="text-orange-500">$</span>
                      <span className="text-zinc-200">current_mission</span>
                    </div>
                    <div className="pl-4 text-emerald-400">
                      ✔ Building practical software products
                    </div>
                  </div>

                  {/* Status bar */}
                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                     Open to Internships & Opportunities
                    </span>
                    
                  </div>
                </div>
              </Reveal>
            </div>

          </div>

          {/* ─── HIGHLIGHT METRICS STRIP (Stat Bar) ─── */}
          <div className="mt-14 sm:mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            <Reveal delay={80}>
              <div className="card-lift p-4 rounded-xl bg-[#0c0c10]/80 border border-white/[0.06] hover:border-orange-500/30 transition-all">
                <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading mb-1">
                  B.Tech <span className="text-orange-500 text-base sm:text-lg font-mono">CSE</span>
                </div>
                <div className="text-xs text-zinc-400">NMAMIT Nitte Undergrad</div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-lift p-4 rounded-xl bg-[#0c0c10]/80 border border-white/[0.06] hover:border-orange-500/30 transition-all">
                <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading mb-1">
                  3 <span className="text-orange-500 text-base sm:text-lg font-mono">Featured</span>
                </div>
                <div className="text-xs text-zinc-400">Full-Stack Projects</div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="card-lift p-4 rounded-xl bg-[#0c0c10]/80 border border-white/[0.06] hover:border-orange-500/30 transition-all">
                <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading mb-1">
                  MERN & <span className="text-orange-500 text-base sm:text-lg font-mono">Python</span>
                </div>
                <div className="text-xs text-zinc-400">Full-Stack Frameworks</div>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="card-lift p-4 rounded-xl bg-[#0c0c10]/80 border border-white/[0.06] hover:border-orange-500/30 transition-all">
                <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading mb-1">
                  AI <span className="text-orange-500 text-base sm:text-lg font-mono">Workflow</span>
                </div>
                <div className="text-xs text-zinc-400">AI-Assisted Development</div>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* ─── ABOUT SECTION ─── */}
      <section id="about" className="relative z-10 py-24 md:py-28 px-4 sm:px-6 border-t border-white/[0.06] bg-[#08080b]">
        <div className="max-w-6xl mx-auto">
          
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400">About Me</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
              <Reveal delay={100}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading leading-snug">
                  Learning software development by building practical applications.
                </h2>
              </Reveal>
              
              <Reveal delay={180}>
                <p>
                  I am a Computer Science undergraduate at <strong className="text-white">N.M.A.M. Institute of Technology, Nitte</strong>, focused on full-stack development. I enjoy learning how modern frontend interfaces, backend APIs, and databases work together to build useful software.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <p>
                  I have built and deployed web applications using React, Node.js, Express, Python, FastAPI, MongoDB, and PostgreSQL, hosting them on platforms like Vercel and render.
                </p>
              </Reveal>

              <Reveal delay={300}>
                <p>
                  I actively incorporate <strong className="text-orange-400 font-medium">modern AI-assisted development tools</strong> like Antigravity, Chat GPT Codex into my development workflow. This helps me explore unfamiliar integration requirements (such as third-party APIs and automated messaging), prototype faster, and focus on clean code and testing.
                </p>
              </Reveal>
            </div>

            {/* Right Architecture Cards */}
            <div className="lg:col-span-5 space-y-4">
              
              <Reveal delay={150}>
                <div className="card-lift p-6 rounded-2xl bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_30px_rgba(255,85,0,0.08)] transition-all">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                    <Terminal size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">Full-Stack Development</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Hands-on experience building projects across React, Express, FastAPI, MongoDB, and PostgreSQL.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={250}>
                <div className="card-lift p-6 rounded-2xl bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_30px_rgba(255,85,0,0.08)] transition-all">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                    <Zap size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">Practical Applications</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Building tools that solve everyday tasks—like flight logs for AeroClub Nitte, mess meal tracking, and agricultural selling.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={350}>
                <div className="card-lift p-6 rounded-2xl bg-[#0e0e14] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_30px_rgba(255,85,0,0.08)] transition-all">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                    <Cpu size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">AI-Assisted Workflow</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Using AI tools to assist with coding, debugging third-party integrations, and testing application logic.
                  </p>
                </div>
              </Reveal>

            </div>

          </div>

        </div>
      </section>

      {/* ─── FEATURED PROJECTS ─── */}
      <section id="projects" className="relative z-10 py-24 md:py-28 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-[2px] bg-orange-500"></span>
                  <span className="text-xs font-mono uppercase tracking-widest text-orange-400"> Projects</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading">
                  Featured Projects
                </h2>
              </div>
              <p className="text-zinc-400 text-sm md:text-base max-w-md">
                Full-stack web applications I built to solve real problems, with working frontend interfaces, backend APIs, and live deployments.
              </p>
            </div>
          </Reveal>

          {/* PROJECT SHOWCASES */}
          <div className="space-y-20 sm:space-y-24">
            {flagshipProjects.map((project, index) => {
              const isEven = index % 2 === 1;

              return (
                <Reveal key={project.id} delay={index * 120}>
                  <div 
                    className={`card-lift relative rounded-3xl bg-[#0c0c11] border ${
                      project.isFlagshipPrimary 
                        ? 'border-orange-500/40 shadow-[0_20px_70px_rgba(255,85,0,0.12)]' 
                        : 'border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.7)]'
                    } p-6 sm:p-8 md:p-12 group hover:border-orange-500/50 hover:shadow-[0_25px_70px_rgba(255,85,0,0.14)] transition-all duration-300 overflow-hidden`}
                  >
                    {/* Ambient spotlight behind project card */}
                    <div className={`absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl ${project.accentColor} rounded-full blur-3xl pointer-events-none opacity-70`}></div>
                    
                    {/* Big Stylized Number Watermark */}
                    <div className="absolute top-4 right-8 font-heading font-black text-7xl sm:text-9xl text-white/[0.03] select-none pointer-events-none">
                      {project.number}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                      
                      {/* Project Information */}
                      <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                        
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono uppercase mb-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                          {project.badge}
                        </div>

                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading mb-4 leading-tight group-hover:text-orange-400 transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-zinc-300 text-base md:text-lg mb-6 leading-relaxed">
                          {project.tagline}
                        </p>

                        {/* Problem & Solution summary */}
                        <div className="p-4 rounded-xl bg-[#111116] border border-white/[0.06] mb-6 space-y-2">
                          <div className="text-xs font-mono uppercase tracking-wide text-orange-400">The Problem:</div>
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        {/* Tech Stack Tags */}
                        <div className="flex flex-wrap gap-2 mb-8">
                          {project.techStack.map((tech, idx) => (
                            <span 
                              key={idx} 
                              className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#14141a] text-zinc-300 border border-white/[0.06] hover:border-orange-500/30 hover:text-white transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Action Links */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          {project.liveUrl && (
                            <a 
                              href={project.liveUrl} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_20px_rgba(255,85,0,0.3)] transition-all flex items-center gap-1.5"
                            >
                              <span>Live Application</span>
                              <ArrowUpRight size={14} />
                            </a>
                          )}

                          {project.githubRepo && (
                            <a 
                              href={project.githubRepo} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] hover:bg-[#1a1a24] border border-white/[0.08] hover:border-orange-500/40 transition-all flex items-center gap-1.5 group/btn"
                            >
                              <GithubIcon size={14} className="text-zinc-400 group-hover/btn:text-orange-400 transition-colors" />
                              <span>Source Code</span>
                            </a>
                          )}

                          {project.frontendRepo && (
                            <a 
                              href={project.frontendRepo} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] hover:bg-[#1a1a24] border border-white/[0.08] hover:border-orange-500/40 transition-all flex items-center gap-1.5 group/btn"
                            >
                              <GithubIcon size={14} className="text-zinc-400 group-hover/btn:text-orange-400 transition-colors" />
                              <span>Frontend</span>
                            </a>
                          )}

                          {project.backendRepo && (
                            <a 
                              href={project.backendRepo} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] hover:bg-[#1a1a24] border border-white/[0.08] hover:border-orange-500/40 transition-all flex items-center gap-1.5 group/btn"
                            >
                              <GithubIcon size={14} className="text-zinc-400 group-hover/btn:text-orange-400 transition-colors" />
                              <span>Backend</span>
                            </a>
                          )}

                          <button
                            onClick={() => setActiveProjectModal(project)}
                            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-orange-400 hover:text-orange-300 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 hover:border-orange-500/50 transition-all flex items-center gap-1.5 cursor-pointer ml-auto group/deep"
                          >
                            <span>Deep Dive</span>
                            <ArrowRight size={13} className="text-orange-400 group-hover/deep:translate-x-1 transition-transform" />
                          </button>
                        </div>

                      </div>

                      {/* Project Visual / Real Screenshot Showcase */}
                      <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                        <div 
                          onClick={() => setActiveProjectModal(project)}
                          className="relative rounded-2xl bg-[#08080a] border border-white/[0.1] p-2.5 shadow-2xl group/img cursor-pointer transition-all duration-300 hover:scale-[1.015] hover:border-orange-500/50"
                        >
                          {/* Browser mockup header bar */}
                          <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.06] mb-2 bg-[#0d0d12] rounded-t-xl">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700"></span>
                            </div>
                            <div className="text-[11px] font-mono text-zinc-500 truncate max-w-[200px]">
                              {project.liveUrl?.replace('https://', '')}
                            </div>
                            <div className="w-4 h-4 flex items-center justify-center text-zinc-600">
                              <ExternalLink size={12} />
                            </div>
                          </div>

                          {/* Actual Screenshot Preview */}
                          <div className="relative rounded-lg overflow-hidden bg-[#0a0a0e] aspect-[16/10]">
                            <img 
                              src={project.image} 
                              alt={`${project.title} Preview`}
                              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0e]/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-4">
                              <span className="text-xs font-mono font-medium text-orange-300 bg-black/80 px-3 py-1.5 rounded-md border border-orange-500/30">
                                Click to view technical breakdown ↗
                              </span>
                            </div>
                          </div>

                          {/* Project Status Bar */}
                          <div className="mt-2.5 px-3 py-1.5 flex items-center justify-between text-[11px] font-mono text-zinc-400 bg-[#0c0c11] rounded-lg">
                            <span className="flex items-center gap-1.5 text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                              {project.status}
                            </span>
                            <span className="text-zinc-500">Deployed on Vercel</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─── AUTOMATION & INTEGRATIONS SECTION (PART 1 & PART 2) ─── */}
      <section id="automation" className="relative z-10 py-24 md:py-28 px-4 sm:px-6 border-t border-white/[0.06] bg-[#08080b]">
        <div className="max-w-6xl mx-auto">
          
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400">Automations & Workflows</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading">
                  Automation & Integrations
                </h2>
              </div>
              <p className="text-zinc-400 text-sm md:text-base max-w-md">
                Connecting tools, automating workflows, and building practical solutions.
              </p>
            </div>
          </Reveal>

          {/* 3 Compact Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {automationProjects.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 140} className="h-full w-full min-w-0">
                <div className="card-lift h-full w-full min-w-0 rounded-2xl bg-[#0c0c11] border border-white/[0.08] p-5 sm:p-6 hover:border-orange-500/40 hover:shadow-[0_12px_35px_rgba(255,85,0,0.08)] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                  
                  {/* Subtle corner glow on hover */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-all pointer-events-none"></div>

                  <div className="w-full min-w-0">
                    {/* Header: Number & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 border border-orange-500/25 px-2.5 py-1 rounded-md">
                          {item.number}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 truncate">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 font-heading group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-zinc-300 mb-5 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Visual Workflow Diagram - Vertical Column Layout */}
                    <div className="mb-6 p-4 rounded-xl bg-[#09090d] border border-white/[0.06] shadow-inner w-full min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-3 flex items-center justify-between">
                        <span>Workflow Pipeline</span>
                        <span className="text-orange-400/80 flex items-center gap-1.5 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                          Connected Nodes
                        </span>
                      </div>

                      {/* Vertical Connected Nodes */}
                      <div className="flex flex-col space-y-1.5 w-full">
                        {item.nodes.map((node, nIdx) => (
                          <React.Fragment key={nIdx}>
                            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#13131b] border border-white/[0.08] hover:border-orange-500/30 transition-colors w-full">
                              <span className="shrink-0 p-1 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400">
                                {node.icon}
                              </span>
                              <div className="flex items-baseline justify-between w-full min-w-0">
                                <span className="text-xs font-semibold text-zinc-200 truncate">
                                  {node.label}
                                </span>
                                <span className="text-[10px] font-mono text-zinc-500 ml-2 shrink-0">
                                  {node.sub}
                                </span>
                              </div>
                            </div>

                            {/* Vertical animated dashed connector */}
                            {nIdx < item.nodes.length - 1 && (
                              <div className="flex items-center justify-center py-0.5 text-orange-500">
                                <svg width="12" height="14" viewBox="0 0 12 14" className="overflow-visible">
                                  <line 
                                    x1="6" 
                                    y1="0" 
                                    x2="6" 
                                    y2="9" 
                                    stroke="rgba(255, 85, 0, 0.65)" 
                                    strokeWidth="1.5" 
                                    className="animate-flow-dash-vertical" 
                                  />
                                  <polygon points="3,9 6,14 9,9" fill="#ff5500" />
                                </svg>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* Contribution Breakdown */}
                    <div className="p-3.5 rounded-xl bg-[#101016] border border-white/[0.04] text-xs text-zinc-400 leading-relaxed mb-6">
                      <strong className="text-zinc-200 block mb-1 font-mono text-[11px] uppercase tracking-wide">
                        Implementation Focus:
                      </strong>
                      {item.contribution}
                    </div>
                  </div>

                  <div>
                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06] mb-4">
                      {item.tech.map((t, i) => (
                        <span 
                          key={i} 
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#13131a] text-zinc-300 border border-white/[0.06]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons: Deep Dive modal for all 3 + Full Case Study link for card 3 */}
                    <div className="flex items-center justify-between gap-3 pt-2">
                      <button
                        onClick={() => setActiveProjectModal({
                          ...item,
                          badge: `${item.number} · Automation & Integration`,
                          tagline: item.description,
                          techStack: item.tech
                        })}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-orange-400 hover:text-orange-300 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 hover:border-orange-500/50 transition-all cursor-pointer group/deep"
                      >
                        <span>Deep Dive</span>
                        <ArrowRight size={13} className="text-orange-400 group-hover/deep:translate-x-1 transition-transform" />
                      </button>

                      {item.caseStudyLink && (
                        <Link 
                          to={item.caseStudyLink}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 hover:text-orange-400 transition-colors group/cs ml-auto"
                        >
                          <span>Full Case Study</span>
                          <ArrowUpRight size={13} className="text-zinc-500 group-hover/cs:text-orange-400 transition-colors" />
                        </Link>
                      )}
                    </div>
                  </div>

                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* ─── TECHNICAL SKILLS ─── */}
      <section id="skills" className="relative z-10 py-24 md:py-28 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400">Skills & Tooling</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading">
                  Technical Skills
                </h2>
              </div>
              <p className="text-zinc-400 text-sm md:text-base max-w-md">
                Core technologies, database engines, and development tools I use for building software projects.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <div 
                  className="card-lift p-6 rounded-2xl bg-[#0c0c11] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_30px_rgba(255,85,0,0.06)] transition-all flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                        {cat.icon}
                      </div>
                      <h3 className="text-lg font-bold text-white font-heading group-hover:text-orange-400 transition-colors">
                        {cat.title}
                      </h3>
                    </div>

                    <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {cat.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="px-3 py-1 text-xs font-mono rounded-lg bg-[#121218] text-zinc-300 border border-white/[0.06] hover:border-orange-500/30 hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* AI-Assisted Workflow Philosophy Note */}
          <Reveal delay={200}>
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-orange-500/10 via-[#0e0e14] to-[#0e0e14] border border-orange-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                  <Sparkles size={20} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-heading">AI-Assisted Workflow Approach</div>
                  <div className="text-xs text-zinc-400">
                    I use modern AI tools like Antigravity to support my workflow—helping me explore unfamiliar concepts, integrate APIs, and test application logic while maintaining clear understanding of the codebase.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* ─── EXPERIENCE AND CAMPUS INVOLVEMENT ─── */}
      <section id="experience" className="relative z-10 py-24 md:py-28 px-4 sm:px-6 border-t border-white/[0.06] bg-[#08080b]">
        <div className="max-w-6xl mx-auto">
          
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400">Experience & Activities</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading">
                  Campus Experience & Roles
                </h2>
              </div>
              <p className="text-zinc-400 text-sm max-w-md">
                Active contributions within AeroClub Nitte—developing software tools, creating media, and helping with club activities.
              </p>
            </div>
          </Reveal>

          <div className="space-y-6">
            
            {/* Role 1: Social Media Core Member */}
            <Reveal delay={100}>
              <div className="card-lift p-8 rounded-2xl bg-[#0c0c11] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_35px_rgba(255,85,0,0.06)] transition-all group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                      <Video size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-heading group-hover:text-orange-400 transition-colors">
                        Social Media Core Member
                      </h3>
                      <div className="text-sm text-orange-400/90 font-mono">AeroClub Nitte</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 border border-white/[0.06] bg-white/[0.02] px-3 py-1 rounded-full self-start sm:self-auto">
                    Present
                  </span>
                </div>
                <p className="text-zinc-300 text-base leading-relaxed mb-4">
                  Managing the club’s social media content as a video editor and poster designer. <br></br>
                  Creating videos, promotional posters, and digital content for club activities and events. <br></br>
                  Worked as a part of media team to cover the RC Aeromodelling Workshop, capturing its technical sessions, hands-on activities, and key moments through photography and video.                </p>
                <div className="flex items-center gap-4 text-xs font-mono text-zinc-400 pt-3 border-t border-white/[0.06]">
                  <a 
                    href="https://www.instagram.com/manoj_hegde__?igsh=Mmxpb2JybTJra3ln" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors group/link"
                  >
                    <InstagramIcon size={14} className="text-zinc-400 group-hover/link:text-orange-400 transition-colors" />
                    <span>View Creative Media on Instagram</span>
                    <ArrowUpRight size={12} className="text-zinc-500 group-hover/link:text-orange-400 transition-colors" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Role 2: Web Developer */}
            <Reveal delay={200}>
              <div className="card-lift p-8 rounded-2xl bg-[#0c0c11] border border-white/[0.08] hover:border-orange-500/40 hover:shadow-[0_10px_35px_rgba(255,85,0,0.06)] transition-all group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                      <Code2 size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-heading group-hover:text-orange-400 transition-colors">
                        Web Developer — Pilot Portal
                      </h3>
                      <div className="text-sm text-orange-400/90 font-mono">AeroClub Nitte</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-500 border border-white/[0.06] bg-white/[0.02] px-3 py-1 rounded-full self-start sm:self-auto">
                    Present
                  </span>
                </div>
                <p className="text-zinc-300 text-base leading-relaxed mb-4">
                  Developing and maintaining the club’s digital presence and flight management tools. Built the MERN-based Pilot Portal to manage pilot flight records, battery maintenance, and flight logs.<br>
                  </br> Also developed club membership and RC workshop registration systems with automated registration tracking, payment verification</p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400 pt-3 border-t border-white/[0.06]">
                  <a 
                    href="https://aeroclub-nitte-pilot-portal.vercel.app/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors group/link"
                  >
                    <ExternalLink size={14} className="text-orange-400 group-hover/link:text-orange-300 transition-colors" />
                    <span>Live Pilot Portal</span>
                    <ArrowUpRight size={12} className="text-zinc-500 group-hover/link:text-orange-400 transition-colors" />
                  </a>
                  <a 
                    href="https://github.com/ManojHegde-2025/Pilot-Portal-Frontend" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors group/link"
                  >
                    <GithubIcon size={14} className="text-zinc-400 group-hover/link:text-orange-400 transition-colors" />
                    <span>Frontend Repository</span>
                    <ArrowUpRight size={12} className="text-zinc-500 group-hover/link:text-orange-400 transition-colors" />
                  </a>
                  <a 
                    href="https://github.com/ManojHegde-2025/Pilot-Portal-Backend" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-1.5 text-zinc-300 hover:text-orange-400 transition-colors group/link"
                  >
                    <GithubIcon size={14} className="text-zinc-400 group-hover/link:text-orange-400 transition-colors" />
                    <span>Backend Repository</span>
                    <ArrowUpRight size={12} className="text-zinc-500 group-hover/link:text-orange-400 transition-colors" />
                  </a>
                </div>
              </div>
            </Reveal>

          </div>

        </div>
      </section>

      {/* ─── CONTACT SECTION ─── */}
      <section id="contact" className="relative z-10 py-32 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center">
          
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Let's Collaborate
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight font-heading mb-6 leading-tight">
              Have an idea? <br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Let’s build something.
              </span>
            </h2>

            <p className="text-zinc-300 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              I am always interested in discussing software engineering opportunities, practical web applications, or collaborating on innovative projects.
            </p>
          </Reveal>

          {/* Quick Copy Email Card */}
          <Reveal delay={150}>
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-3 sm:p-2 rounded-2xl bg-[#0c0c11] border border-white/[0.08] shadow-[0_15px_40px_rgba(0,0,0,0.6)] mb-10">
              <div className="px-5 py-2 font-mono text-sm text-zinc-300 flex items-center gap-2">
                <Mail size={16} className="text-orange-400" />
                <span>manojhegde198@gmail.com</span>
              </div>
              
              <button 
                onClick={handleCopyEmail}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_15px_rgba(255,85,0,0.3)] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>

          {/* Contact Direct Actions */}
          <Reveal delay={250}>
            <div className="flex flex-wrap justify-center items-center gap-4 mb-16">
              <a 
                href="mailto:manojhegde198@gmail.com"
                className="px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_25px_rgba(255,85,0,0.3)] transition-all flex items-center gap-2"
              >
                <Mail size={16} />
                <span>Send Email</span>
              </a>

              <button 
                onClick={() => setResumeModalOpen(true)}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm tracking-wide bg-[#111116] hover:bg-[#16161e] text-zinc-200 hover:text-white border border-white/[0.08] hover:border-orange-500/40 transition-all flex items-center gap-2 cursor-pointer"
              >
                <FileText size={16} className="text-orange-400" />
                <span>Review Resume</span>
              </button>
            </div>
          </Reveal>

          {/* Social icons row */}
          <Reveal delay={350}>
            <div className="flex justify-center items-center gap-6 pt-8 border-t border-white/[0.06]">
              <a 
                href="https://github.com/ManojHegde-2025" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 rounded-xl bg-[#0c0c11] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/in/manoj-m-hegde-3a21a0373/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 rounded-xl bg-[#0c0c11] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <a 
                href="https://www.instagram.com/manoj_hegde__?igsh=Mmxpb2JybTJra3ln" 
                target="_blank" 
                rel="noreferrer" 
                className="w-11 h-11 rounded-xl bg-[#0c0c11] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </Reveal>

        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="relative z-10 py-8 px-4 sm:px-6 border-t border-white/[0.08] bg-[#050507]">
        <div className="max-w-6xl mx-auto flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-5 md:gap-4">
          
          {/* Left Side — Navigation */}
      
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 group cursor-pointer text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-mono font-bold text-sm group-hover:bg-orange-500 group-hover:text-black transition-all">
              /
            </div>
            <div>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-orange-400 transition-colors">
                Manoj Hegde
              </span>
            </div>
          </button>

          {/* Centre — Copyright (Horizontally centred) */}
          <div className="text-center text-xs font-mono text-zinc-500 whitespace-nowrap order-last md:order-none">
            © 2026 Built by Manoj
          </div>

          {/* Right Side — Back to Top */}
          <div className="flex items-center justify-center md:justify-end">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors group cursor-pointer py-1"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} className="text-orange-400/80 group-hover:text-orange-400 group-hover:-translate-y-0.5 transition-all" />
            </button>
          </div>

        </div>
      </footer>

      {/* ─── PROJECT / AUTOMATION DEEP DIVE MODAL ─── */}
      {activeProjectModal && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProjectModal(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md overflow-hidden animate-fadeIn"
        >
          <div className="relative w-full max-w-3xl max-h-[85vh] sm:max-h-[88vh] flex flex-col rounded-3xl bg-[#0d0d12] border border-white/[0.1] shadow-2xl text-zinc-200 overflow-hidden my-auto">
            
            {/* Sticky Header with Close Button */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#0d0d12]/95 backdrop-blur-md border-b border-white/[0.08]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono uppercase">
                <span>{activeProjectModal.badge || activeProjectModal.category}</span>
              </div>
              <button 
                onClick={() => setActiveProjectModal(null)}
                className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div ref={modalBodyRef} className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6 flex-1">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {activeProjectModal.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">
                  {activeProjectModal.tagline || activeProjectModal.description}
                </p>
              </div>

              {/* Screenshot preview if available */}
              {activeProjectModal.image && (
                <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-black">
                  <img 
                    src={activeProjectModal.image} 
                    alt={activeProjectModal.title}
                    className="w-full max-h-72 object-cover object-top"
                  />
                </div>
              )}

              {/* Connected Workflow Nodes if automation project */}
              {activeProjectModal.nodes && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                    Connected Workflow Steps
                  </h4>
                  <div className="p-4 rounded-xl bg-[#09090d] border border-white/[0.06] flex flex-col space-y-2">
                    {activeProjectModal.nodes.map((n, i) => (
                      <React.Fragment key={i}>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-[#121218] border border-white/[0.04]">
                          <div className="flex items-center gap-3">
                            <span className="p-1 rounded-md bg-orange-500/10 text-orange-400">{n.icon}</span>
                            <span className="text-sm font-medium text-white">{n.label}</span>
                          </div>
                          <span className="text-xs font-mono text-zinc-500">{n.sub}</span>
                        </div>
                        {i < activeProjectModal.nodes.length - 1 && (
                          <div className="flex justify-center text-orange-500 py-0.5">
                            <svg width="12" height="14" viewBox="0 0 12 14">
                              <line x1="6" y1="0" x2="6" y2="9" stroke="rgba(255, 85, 0, 0.7)" strokeWidth="1.5" className="animate-flow-dash-vertical" />
                              <polygon points="3,9 6,14 9,9" fill="#ff5500" />
                            </svg>
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                  Problem Context
                </h4>
                <p className="text-zinc-300">
                  {activeProjectModal.problem || activeProjectModal.description}
                </p>
              </div>

              {activeProjectModal.solution && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                    What the Application Does
                  </h4>
                  <p className="text-zinc-300">
                    {activeProjectModal.solution}
                  </p>
                </div>
              )}

              {activeProjectModal.features && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-zinc-300">
                    {activeProjectModal.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-[#121218] border border-white/[0.04]">
                        <CheckCircle2 size={16} className="text-orange-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                  My Contribution
                </h4>
                <div className="p-4 rounded-xl bg-[#111116] border border-white/[0.06] text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {activeProjectModal.contribution}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-2 font-bold">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(activeProjectModal.techStack || activeProjectModal.tech || []).map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#14141a] text-zinc-300 border border-white/[0.06]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="sticky bottom-0 z-20 px-6 sm:px-8 py-4 bg-[#0d0d12]/95 backdrop-blur-md border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {activeProjectModal.liveUrl && (
                  <a 
                    href={activeProjectModal.liveUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_15px_rgba(255,85,0,0.3)] flex items-center gap-1.5 transition-all"
                  >
                    <span>Visit Live Application</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}

                {activeProjectModal.githubRepo && (
                  <a 
                    href={activeProjectModal.githubRepo} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] border border-white/[0.08] hover:border-orange-500/40 flex items-center gap-1.5 transition-all group"
                  >
                    <GithubIcon size={14} className="text-zinc-400 group-hover:text-orange-400 transition-colors" />
                    <span>View Repository</span>
                  </a>
                )}

                {activeProjectModal.frontendRepo && (
                  <a 
                    href={activeProjectModal.frontendRepo} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] border border-white/[0.08] hover:border-orange-500/40 flex items-center gap-1.5 transition-all group"
                  >
                    <GithubIcon size={14} className="text-zinc-400 group-hover:text-orange-400 transition-colors" />
                    <span>Frontend Repo</span>
                  </a>
                )}

                {activeProjectModal.backendRepo && (
                  <a 
                    href={activeProjectModal.backendRepo} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-zinc-300 hover:text-orange-400 bg-[#14141b] border border-white/[0.08] hover:border-orange-500/40 flex items-center gap-1.5 transition-all group"
                  >
                    <GithubIcon size={14} className="text-zinc-400 group-hover:text-orange-400 transition-colors" />
                    <span>Backend Repo</span>
                  </a>
                )}

                {activeProjectModal.caseStudyLink && (
                  <Link 
                    to={activeProjectModal.caseStudyLink}
                    onClick={() => setActiveProjectModal(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-orange-400 hover:text-orange-300 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 flex items-center gap-1.5 transition-all"
                  >
                    <span>Full Case Study Page</span>
                    <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>

              <button 
                onClick={() => setActiveProjectModal(null)}
                className="text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
              >
                Close (ESC)
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ─── RESUME OVERVIEW MODAL ─── */}
      {resumeModalOpen && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) setResumeModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md overflow-hidden animate-fadeIn"
        >
          <div className="relative w-full max-w-2xl max-h-[85vh] sm:max-h-[88vh] flex flex-col rounded-3xl bg-[#0d0d12] border border-white/[0.1] shadow-2xl text-zinc-200 overflow-hidden my-auto">
            
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#0d0d12]/95 backdrop-blur-md border-b border-white/[0.08]">
              <div>
                <span className="text-xs font-mono uppercase text-orange-400 block">Curriculum Vitae Overview</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                  Manoj Hegde
                </h3>
              </div>
              <button 
                onClick={() => setResumeModalOpen(false)}
                className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div ref={resumeBodyRef} className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6 flex-1 text-sm">
              <div className="p-3.5 rounded-xl bg-[#111116] border border-white/[0.06] flex flex-wrap gap-4 text-xs font-mono text-zinc-400">
                <span>📍 Udupi, Karnataka</span>
                <span>✉️ manojhegde198@gmail.com</span>
                <span>📞 +91 6363548272</span>
              </div>

              {/* Education */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-3 font-bold">
                  Education
                </h4>
                <div className="p-4 rounded-xl bg-[#111116] border border-white/[0.06]">
                  <div className="flex justify-between items-start mb-1">
                    <div className="font-bold text-white text-sm">B.Tech in Computer Science and Engineering</div>
                    <span className="text-xs font-mono text-orange-400">Currently Pursuing</span>
                  </div>
                  <div className="text-xs text-zinc-400">N.M.A.M. Institute of Technology, Nitte</div>
                </div>
              </div>

              {/* Featured Projects */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-3 font-bold">
                  Featured Projects
                </h4>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="p-3 rounded-lg bg-[#111116] border border-white/[0.04]">
                    <div className="font-semibold text-white">AeroClub Flight Management System (MERN Stack)</div>
                    <div className="text-xs text-zinc-400">Independently built flight logging system for AeroClub Nitte with Google Sheets sync.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#111116] border border-white/[0.04]">
                    <div className="font-semibold text-white">Smart Mess Management (Next.js, FastAPI, PostgreSQL)</div>
                    <div className="text-xs text-zinc-400">QR attendance validation, ledger accounting, and machine learning demand forecasting.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#111116] border border-white/[0.04]">
                    <div className="font-semibold text-white">Rajya Krishi Banda (React, Vite, FastAPI, PostgreSQL)</div>
                    <div className="text-xs text-zinc-400">Direct agricultural marketplace platform for marginal farmers (DevHack 2026).</div>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 mb-3 font-bold">
                  Campus Involvement
                </h4>
                <div className="p-3 rounded-lg bg-[#111116] border border-white/[0.04] text-xs">
                  <div className="font-semibold text-white">Social Media Core Member & Web Developer — AeroClub Nitte</div>
                  <div className="text-zinc-400 mt-0.5">Video editing, poster designing, and building the web portal for flight records.</div>
                </div>
              </div>
            </div>

            {/* Sticky Action CTAs */}
            <div className="sticky bottom-0 z-20 px-6 sm:px-8 py-4 bg-[#0d0d12]/95 backdrop-blur-md border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <a 
                href="mailto:manojhegde198@gmail.com?subject=Resume%20Inquiry%20-%20Manoj%20Hegde"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-400 text-black shadow-[0_0_15px_rgba(255,85,0,0.3)] flex items-center gap-1.5 transition-all"
              >
                <Mail size={14} />
                <span>Request Full PDF / Inquire</span>
              </a>

              <a 
                href="https://www.linkedin.com/in/manoj-m-hegde-3a21a0373/"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#14141b] text-zinc-300 hover:text-orange-400 border border-white/[0.08] hover:border-orange-500/40 flex items-center gap-1.5 transition-all group"
              >
                <LinkedinIcon size={14} className="text-zinc-400 group-hover:text-orange-400 transition-colors" />
                <span>LinkedIn Profile</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
