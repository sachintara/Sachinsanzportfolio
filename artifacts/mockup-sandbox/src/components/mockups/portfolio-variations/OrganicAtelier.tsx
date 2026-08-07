import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function OrganicAtelier() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#2c1810] selection:bg-[#3d6b4f] selection:text-[#f5f0e8] overflow-x-hidden">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        
        .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }
        .font-sans {
          font-family: 'DM Sans', sans-serif;
        }
      `}} />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 pt-24 pb-12 overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="max-w-7xl mx-auto w-full relative z-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl pt-24 md:pt-0"
          >
            <h1 className="font-serif text-6xl md:text-[8rem] lg:text-[9rem] leading-[1.05] tracking-tight text-[#2c1810]">
              I design products <br/> that feel <span className="relative inline-block whitespace-nowrap">
                inevitable.
                <svg className="absolute -bottom-1 md:-bottom-4 left-0 w-full h-8 overflow-visible" viewBox="0 0 200 20" preserveAspectRatio="none">
                  <motion.path 
                    d="M 5,15 Q 50,5 100,12 T 195,15" 
                    fill="none" 
                    stroke="#b85c38" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }} 
                    animate={{ pathLength: 1, opacity: 1 }} 
                    transition={{ delay: 1.6, duration: 1.2, ease: "easeOut" }} 
                  />
                </svg>
              </span>
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, rotate: -4, x: 20 }} 
            animate={{ opacity: 1, rotate: 2, x: 0 }} 
            transition={{ delay: 0.8, duration: 1.2, type: "spring", bounce: 0.3 }}
            className="absolute right-0 top-0 md:top-12 bg-[#f5f0e8] border border-[#2c1810]/10 p-6 md:p-8 rounded-sm shadow-2xl shadow-[#2c1810]/5 max-w-[260px] z-20 hidden md:block backdrop-blur-sm"
            style={{ transformOrigin: 'top right' }}
          >
            <h2 className="font-serif text-3xl text-[#2c1810]">Alex Chen</h2>
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-[#3d6b4f] mt-3 font-medium">Principal Product Designer</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 1.2, duration: 1 }}
            className="md:hidden mt-16 border-l-2 border-[#3d6b4f] pl-4"
          >
            <h2 className="font-serif text-2xl text-[#2c1810]">Alex Chen</h2>
            <p className="font-sans text-xs uppercase tracking-widest text-[#3d6b4f] mt-1">Principal Product Designer</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Break Band */}
      <div className="w-full h-2 md:h-3 bg-[#3d6b4f] opacity-90" />

      {/* Work Grid */}
      <section className="py-24 md:py-48 px-6 md:px-16 bg-[#f5f0e8] relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="mb-16 md:mb-32 flex items-baseline gap-6"
          >
            <h2 className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] text-[#3d6b4f] font-medium whitespace-nowrap">Selected Works</h2>
            <div className="flex-1 h-px bg-[#2c1810]/10" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16">
            
            {/* Project 1 - Large */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              whileHover={{ y: -8, transition: { duration: 0.4, ease: "easeOut" } }}
              className="md:col-span-8 group relative"
            >
              <div className="aspect-[4/3] md:aspect-[3/2] rounded-sm relative overflow-hidden bg-[#3d6b4f] shadow-lg shadow-[#2c1810]/5 group-hover:shadow-2xl group-hover:shadow-[#3d6b4f]/20 transition-all duration-700">
                <img 
                  src="/__mockup/images/organic-hero.jpg" 
                  alt="Compass Project"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 group-hover:scale-105 group-hover:opacity-70 transition-all duration-1000 ease-out" 
                />
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-[#f5f0e8] bg-gradient-to-t from-[#2c1810]/60 via-transparent to-transparent">
                  <h3 className="font-serif text-4xl md:text-5xl transform group-hover:translate-x-2 transition-transform duration-500">Compass</h3>
                  <div className="flex items-center gap-4 mt-3">
                    <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-90">2024</p>
                    <span className="w-8 h-px bg-[#f5f0e8]/50 group-hover:w-16 transition-all duration-500" />
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Project 2 - Small */}
            <motion.div 
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              whileHover={{ y: -8, transition: { duration: 0.4, ease: "easeOut" } }}
              className="md:col-span-4 md:mt-32 group relative"
            >
              <div className="aspect-[3/4] rounded-sm relative overflow-hidden bg-[#b85c38] shadow-lg shadow-[#2c1810]/5 group-hover:shadow-2xl group-hover:shadow-[#b85c38]/20 transition-all duration-700">
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end text-[#f5f0e8] bg-gradient-to-t from-[#2c1810]/40 to-transparent">
                  <h3 className="font-serif text-3xl md:text-4xl transform group-hover:translate-x-2 transition-transform duration-500">Meridian</h3>
                  <div className="flex items-center gap-4 mt-3">
                    <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-90">2023</p>
                    <span className="w-8 h-px bg-[#f5f0e8]/50 group-hover:w-12 transition-all duration-500" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Project 3 - Large Staggered */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              whileHover={{ y: -8, transition: { duration: 0.4, ease: "easeOut" } }}
              className="md:col-span-9 md:col-start-3 md:-mt-16 group relative"
            >
              <div className="aspect-[16/9] md:aspect-[21/9] rounded-sm relative overflow-hidden bg-[#2c1810] shadow-lg shadow-[#2c1810]/5 group-hover:shadow-2xl group-hover:shadow-[#2c1810]/20 transition-all duration-700">
                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-[#f5f0e8] bg-gradient-to-t from-black/40 to-transparent">
                  <h3 className="font-serif text-4xl md:text-5xl transform group-hover:translate-x-2 transition-transform duration-500">Atlas</h3>
                  <div className="flex items-center gap-4 mt-3">
                    <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-90">2022</p>
                    <span className="w-8 h-px bg-[#f5f0e8]/50 group-hover:w-16 transition-all duration-500" />
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Break Band */}
      <div className="w-full h-2 md:h-3 bg-[#b85c38] opacity-90" />

      {/* Philosophy */}
      <section className="py-32 md:py-48 px-6 md:px-16 bg-[#2c1810] text-[#f5f0e8] relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-12 md:mb-16 text-[#f5f0e8]"
          >
            "The best products don't feel built, they feel <span className="italic text-[#b85c38]">grown</span>."
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-24 md:w-32 h-px bg-[#3d6b4f] mb-12 md:mb-16 origin-left" 
          />
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-sans text-lg md:text-2xl leading-relaxed text-[#f5f0e8]/80 max-w-2xl font-light"
          >
            With a decade of experience bridging physical and digital spaces, I believe in craft over assembly. Everything I touch is meant to wear beautifully over time, adopting the patina of real human use.
          </motion.p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-16 bg-[#2c1810] border-t border-[#f5f0e8]/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-sans text-xs uppercase tracking-widest text-[#f5f0e8]/50">© 2024 Alex Chen</p>
        <div className="flex gap-8">
          {['Email', 'Twitter', 'LinkedIn'].map((link) => (
            <a key={link} href="#" className="font-sans text-xs uppercase tracking-widest text-[#f5f0e8]/70 hover:text-[#b85c38] transition-colors">
              {link}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
