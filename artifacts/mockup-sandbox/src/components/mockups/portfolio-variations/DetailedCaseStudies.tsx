import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Dribbble, Twitter, ArrowUpRight } from 'lucide-react';
import './_group.css';

export function DetailedCaseStudies() {
  const projects = [
    {
      id: "compass",
      name: "Compass",
      year: "2024",
      desc: "Navigation system redesign",
      impact: "34% faster task completion"
    },
    {
      id: "meridian",
      name: "Meridian",
      year: "2023",
      desc: "AI-first onboarding",
      impact: "2.4× activation improvement"
    },
    {
      id: "atlas",
      name: "Atlas",
      year: "2022",
      desc: "Design system architecture",
      impact: "60% faster design-dev handoff"
    }
  ];

  const caseStudies = [
    {
      id: "compass-deep",
      client: "Compass Navigation",
      role: "Lead Product Designer",
      timeline: "6 Months",
      title: "Reimagining wayfinding for the next billion users.",
      challenge: "The existing navigation architecture was fragmented across three legacy platforms, leading to a 42% drop-off rate during complex route planning.",
      solution: "We introduced a unified, predictive routing engine with an adaptive interface that surfaces contextual actions based on travel modality.",
      image: "/__mockup/images/detailedcasestudies_compass.png",
      tags: ["UX Strategy", "Prototyping", "User Testing"]
    },
    {
      id: "meridian-deep",
      client: "Meridian AI",
      role: "Principal Designer",
      timeline: "4 Months",
      title: "Designing trust in autonomous financial systems.",
      challenge: "Users were hesitant to delegate financial decisions to an AI agent due to a lack of transparency in how the model arrived at its recommendations.",
      solution: "Created an 'explainable AI' framework that visualizes the decision tree in real-time, building user confidence through progressive disclosure.",
      image: "/__mockup/images/detailedcasestudies_meridian.png",
      tags: ["AI Interaction", "Data Viz", "Motion Design"]
    },
    {
      id: "atlas-deep",
      client: "Atlas Enterprise",
      role: "Design Systems Architect",
      timeline: "8 Months",
      title: "Scaling design across 40+ product teams.",
      challenge: "Inconsistent UI patterns and redundant component builds were costing engineering teams thousands of hours per quarter.",
      solution: "Architected a multi-brand, themeable component library using Design Tokens, reducing time-to-market for new features by 60%.",
      image: "/__mockup/images/detailedcasestudies_atlas.png",
      tags: ["Design Systems", "Figma Variables", "React"]
    }
  ];

  return (
    <div className="font-sans min-h-screen text-gray-900 bg-[#f7f6fc] relative selection:bg-indigo-200 selection:text-indigo-900">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute rounded-full"
          style={{
            top: '-10%', left: '20%', width: '80vw', height: '80vw',
            background: 'rgba(107, 107, 219, 0.3)',
            filter: 'blur(80px)',
            animation: 'glass-drift1 40s ease-in-out infinite alternate'
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            top: '10%', right: '-10%', width: '60vw', height: '60vw',
            background: 'rgba(212, 160, 192, 0.2)',
            filter: 'blur(80px)',
            animation: 'glass-drift2 55s ease-in-out infinite alternate'
          }}
        />
        <div 
          className="absolute rounded-full"
          style={{
            bottom: '-20%', left: '10%', width: '70vw', height: '70vw',
            background: 'rgba(160, 196, 184, 0.15)',
            filter: 'blur(80px)',
            animation: 'glass-drift3 70s ease-in-out infinite alternate'
          }}
        />
      </div>

      {/* Navigation */}
      <nav 
        className="fixed top-0 left-0 w-full px-8 py-6 flex justify-between items-center z-50"
        style={{ 
          background: 'rgba(255,255,255,0.15)', 
          backdropFilter: 'blur(16px)', 
          WebkitBackdropFilter: 'blur(16px)', 
          borderBottom: '1px solid rgba(255,255,255,0.3)' 
        }}
      >
        <span className="text-sm font-medium tracking-widest uppercase text-gray-800">Alex Morgan</span>
        <div className="flex gap-8 text-sm font-medium text-gray-800 hidden md:flex">
          <a href="#work" className="hover:opacity-60 transition-opacity">Work</a>
          <a href="#case-studies" className="hover:opacity-60 transition-opacity">Case Studies</a>
          <a href="#about" className="hover:opacity-60 transition-opacity">About</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-[100dvh] flex items-center px-8 lg:px-24 pt-20">
          <div className="w-full lg:w-[60%]">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="p-10 lg:p-14"
              style={{
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                background: "rgba(255, 255, 255, 0.45)",
                border: "1px solid rgba(255, 255, 255, 0.7)",
                borderRadius: "24px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.08)"
              }}
            >
              <div className="inline-block px-3 py-1 mb-8 rounded-full border border-gray-900/20 text-xs font-medium tracking-widest uppercase text-gray-800">
                Lead Product Designer
              </div>
              <h1 className="text-6xl lg:text-[72px] font-semibold text-gray-900 leading-[1.1] mb-6 tracking-tight">
                Alex Morgan
              </h1>
              <p className="text-2xl text-gray-800 italic mb-6 font-medium">
                "I design products that feel inevitable."
              </p>
              <p className="text-lg text-gray-700 mb-10 leading-relaxed max-w-xl">
                Obsessed with the space between intention and execution — where product strategy meets craft. Previously at Figma and Linear, now advising ambitious teams building what's next.
              </p>
              <blockquote className="border-l-[3px] border-indigo-400/50 pl-5 mb-10 text-gray-700 font-medium text-sm max-w-md">
                "Great design isn't about aesthetics. It's about decisions that compound over time."
              </blockquote>
              <div className="flex flex-wrap gap-4">
                <motion.a 
                  href="#case-studies"
                  whileHover={{ scale: 1.02 }}
                  className="px-7 py-3.5 bg-gray-900 text-white rounded-full font-medium flex items-center gap-2 shadow-lg shadow-gray-900/20"
                >
                  View Case Studies <ArrowRight size={18} />
                </motion.a>
                <motion.a 
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  className="px-7 py-3.5 border border-gray-900 text-gray-900 rounded-full font-medium bg-white/50 backdrop-blur-sm"
                >
                  Let's Connect
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-white py-32 px-8 lg:px-24">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-5xl lg:text-6xl font-serif text-gray-900 tracking-tight">About</h2>
            </div>
            <div className="lg:w-2/3">
              <div className="space-y-6 text-xl text-gray-600 leading-relaxed mb-16">
                <p>I believe the best tools get out of the way. They empower users to do their best work without friction, almost anticipating their needs before they arise.</p>
                <p>My approach is rooted in systems thinking. I look at the macro patterns of how software is built and used, then drill down into the micro-interactions that make it feel alive.</p>
                <p>Whether it's defining the core architecture of a new product or refining the haptic feedback on a mobile interaction, I bring the same rigor to every level of resolution.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12">
                <div>
                  <div className="text-4xl font-semibold text-gray-900 mb-2">8+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-medium">Years</div>
                </div>
                <div>
                  <div className="text-4xl font-semibold text-gray-900 mb-2">20+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-medium">Products</div>
                </div>
                <div>
                  <div className="text-4xl font-semibold text-gray-900 mb-2">3</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-medium">Companies</div>
                </div>
                <div>
                  <div className="text-4xl font-semibold text-gray-900 mb-2">2</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-medium">Patents</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="work" className="bg-[#fafafa] py-32 px-8 lg:px-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-20 tracking-tight">Selected Work</h2>
            <div className="flex flex-col gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover="hover"
                  className="bg-white p-8 lg:p-12 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 flex flex-col md:flex-row md:items-center justify-between group cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-8 lg:gap-16">
                    <span className="text-gray-300 font-mono text-xl md:text-2xl font-medium">0{i + 1}</span>
                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">{project.name}</h3>
                        <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded border border-gray-100 font-medium tracking-wide">
                          {project.year}
                        </span>
                      </div>
                      <p className="text-gray-600 text-lg md:text-xl mb-2">{project.desc}</p>
                      <p className="text-[#c25e4c] font-medium text-sm md:text-base">{project.impact}</p>
                    </div>
                  </div>
                  <motion.div 
                    variants={{
                      hover: { x: 8, color: "#c25e4c" }
                    }}
                    className="text-gray-200 mt-6 md:mt-0 transition-colors duration-300"
                  >
                    <ArrowRight size={40} strokeWidth={1.5} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Case Studies */}
        <section id="case-studies" className="bg-white py-32 px-8 lg:px-24">
          <div className="max-w-6xl mx-auto">
            <div className="mb-20">
              <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">Case Studies</h2>
              <p className="text-xl text-gray-500 max-w-2xl">Deep dives into the process, challenges, and solutions behind my most impactful work.</p>
            </div>
            
            <div className="space-y-32">
              {caseStudies.map((study, index) => (
                <motion.div 
                  key={study.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-col gap-12"
                >
                  {/* Case Study Header Image */}
                  <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-gray-100 relative group">
                    <img 
                      src={study.image} 
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 border border-gray-900/10 rounded-3xl pointer-events-none"></div>
                  </div>
                  
                  {/* Case Study Content */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                    {/* Meta Data */}
                    <div className="lg:col-span-3 space-y-8">
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-2">Client</div>
                        <div className="font-medium text-gray-900">{study.client}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-2">Role</div>
                        <div className="font-medium text-gray-900">{study.role}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-2">Timeline</div>
                        <div className="font-medium text-gray-900">{study.timeline}</div>
                      </div>
                      <div className="pt-4 flex flex-wrap gap-2">
                        {study.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs font-medium text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Story */}
                    <div className="lg:col-span-9 lg:pl-12">
                      <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-8">
                        {study.title}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c25e4c]"></span>
                            The Challenge
                          </h4>
                          <p className="text-gray-600 leading-relaxed">
                            {study.challenge}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                            The Solution
                          </h4>
                          <p className="text-gray-600 leading-relaxed">
                            {study.solution}
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-12 pt-8 border-t border-gray-100">
                        <button className="inline-flex items-center gap-2 text-[#c25e4c] font-medium hover:text-[#a84c3c] transition-colors group">
                          Read full case study 
                          <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Let's Connect */}
        <section id="contact" className="bg-[#0b0c10] py-32 lg:py-40 px-8 lg:px-24 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-5xl lg:text-7xl font-semibold text-white mb-6 tracking-tight">Let's work together.</h2>
            <p className="text-xl lg:text-2xl text-gray-400 mb-16 font-medium">Open to senior design roles and select advisory projects.</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 bg-white text-gray-900 rounded-full font-medium text-lg mb-20 inline-flex items-center gap-3 transition-colors hover:bg-gray-100"
            >
              Send a message <ArrowRight size={20} />
            </motion.button>
            
            <div className="flex gap-10 text-gray-500">
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={28} /></a>
              <a href="#" className="hover:text-white transition-colors"><Dribbble size={28} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={28} /></a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DetailedCaseStudies;