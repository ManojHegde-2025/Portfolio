import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Zap, 
  Database, 
  FileSpreadsheet, 
  Mail, 
  FileText,
  Share2
} from 'lucide-react';

export default function ClubAutomationProject() {
  const [activeFlow, setActiveFlow] = useState('intake');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const techStack = [
    "Google Apps Script", 
    "JavaScript", 
    "Gmail", 
    "Google Drive", 
    "Google Sheets"
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans antialiased selection:bg-orange-500/30 selection:text-orange-200">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(circle_at_50%_0%,rgba(255,85,0,0.12),transparent_70%)]"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-20">
        
        {/* Navigation back */}
        <nav className="mb-10">
          <Link 
            to="/" 
            className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-orange-400 transition-colors duration-200 group gap-2"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform duration-200 text-orange-500" />
            <span>Back to Portfolio</span>
          </Link>
        </nav>

        {/* Header section */}
        <header className="mb-12 border-b border-white/[0.08] pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <Zap size={13} className="text-orange-400" />
            <span>Workflow Automation Project</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight font-heading">
            Automated Registration System
          </h1>
          
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
            An automated system developed for AeroClub Nitte to process participant registrations, organize records in Google Sheets, verify payments, and send confirmation emails with PDF passes.
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 mt-6">
            {techStack.map((tech, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 text-xs font-mono font-medium rounded-md bg-[#111116] text-orange-300/90 border border-white/[0.08]"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* System Architecture Visualization */}
        <section className="mb-16 bg-[#0d0d12] border border-white/[0.08] rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2 font-heading">
                <Layers size={18} className="text-orange-400" />
                <span>Workflow Steps</span>
              </h2>
              <p className="text-sm text-zinc-400 mt-1">Select a stage to view how data moves through the system.</p>
            </div>
            
            {/* Pipeline State Controller */}
            <div className="bg-[#070709] p-1.5 rounded-xl border border-white/[0.08] inline-flex self-start sm:self-center">
              <button 
                onClick={() => setActiveFlow('intake')}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  activeFlow === 'intake' 
                    ? 'bg-orange-500 text-black font-semibold shadow-[0_0_15px_rgba(255,85,0,0.3)]' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                1. Form Submission
              </button>
              <button 
                onClick={() => setActiveFlow('approval')}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  activeFlow === 'approval' 
                    ? 'bg-orange-500 text-black font-semibold shadow-[0_0_15px_rgba(255,85,0,0.3)]' 
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                2. Verification & Pass
              </button>
            </div>
          </div>

          {/* Workflow Viewport */}
          <div className="bg-[#09090d] border border-white/[0.06] rounded-xl p-6 md:p-8 min-h-[160px] flex items-center justify-center">
            {activeFlow === 'intake' ? (
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center w-full max-w-3xl text-sm">
                <div className="bg-orange-500/10 border border-orange-500/30 p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-orange-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 1</span>
                  <span className="text-white font-medium">Google Form Submission</span>
                </div>
                <div className="text-orange-400 font-bold rotate-90 md:rotate-0 text-lg">➔</div>
                <div className="bg-[#121218] border border-white/[0.08] p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-zinc-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 2</span>
                  <span className="text-zinc-200">Google Apps Script Processes Entry</span>
                </div>
                <div className="text-orange-400 font-bold rotate-90 md:rotate-0 text-lg">➔</div>
                <div className="bg-[#121218] border border-white/[0.08] p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-zinc-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 3</span>
                  <span className="text-zinc-200">Saves Row in Google Sheets</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center w-full max-w-3xl text-sm">
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-emerald-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 1</span>
                  <span className="text-white font-medium">Payment Marked as Paid</span>
                </div>
                <div className="text-orange-400 font-bold rotate-90 md:rotate-0 text-lg">➔</div>
                <div className="bg-[#121218] border border-white/[0.08] p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-zinc-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 2</span>
                  <span className="text-zinc-200">Creates PDF Pass in Google Drive</span>
                </div>
                <div className="text-orange-400 font-bold rotate-90 md:rotate-0 text-lg">➔</div>
                <div className="bg-[#121218] border border-white/[0.08] p-4 rounded-xl w-full md:w-1/3">
                  <span className="block font-bold text-zinc-400 uppercase tracking-widest text-[10px] mb-1 font-mono">Step 3</span>
                  <span className="text-zinc-200">Sends Pass via Confirmation Email</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Case Study Details */}
        <section className="space-y-10 text-zinc-300 text-base leading-relaxed max-w-3xl">
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2 font-heading">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
              The Problem
            </h3>
            <p className="text-zinc-400">
              Managing participant registrations manually for club events and workshops required a lot of time. Tracking registration fees, recording student details in spreadsheets, and manually sending confirmation emails caused delays.
            </p>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-2 font-heading">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
              How the Solution Works
            </h3>
            <p className="mb-4 text-zinc-400">
              I used Google Apps Script to connect Google Forms, Google Sheets, Google Drive, and Gmail into an automated workflow without requiring paid servers:
            </p>
            <ul className="space-y-4 text-sm md:text-base">
              <li className="p-4 rounded-xl bg-[#0d0d12] border border-white/[0.06]">
                <strong className="text-white block mb-1">Batch Spreadsheet Operations:</strong>
                <span className="text-zinc-400">Read and updated spreadsheet records in batches rather than cell-by-cell to keep script execution quick and stay within Google Apps Script limits.</span>
              </li>
              <li className="p-4 rounded-xl bg-[#0d0d12] border border-white/[0.06]">
                <strong className="text-white block mb-1">Automated PDF Pass Creation:</strong>
                <span className="text-zinc-400">Filled student names and registration details into a Google Docs template, generated a PDF pass in Google Drive, and prepared it for delivery.</span>
              </li>
              <li className="p-4 rounded-xl bg-[#0d0d12] border border-white/[0.06]">
                <strong className="text-white block mb-1">Automated Email Notification:</strong>
                <span className="text-zinc-400">Sent confirmation emails directly using Gmail with the generated PDF pass attached as soon as payment was confirmed.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-gradient-to-r from-orange-500/10 via-[#0e0e14] to-[#0e0e14] border-l-4 border-orange-500 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2 font-heading">
              <CheckCircle2 size={18} className="text-orange-400" />
              <span>Project Outcome</span>
            </h3>
            <p className="text-sm md:text-base text-zinc-400">
              Replaced manual spreadsheet logging and individual emails with an automated workflow. It was used successfully for AeroClub membership registrations and the RC Aeromodelling Workshop registrations.
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
