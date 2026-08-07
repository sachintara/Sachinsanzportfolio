import React, { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({
  value,
  isFloat = false,
}: {
  value: number;
  isFloat?: boolean;
}) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
        onUpdate(val) {
          if (nodeRef.current) {
            nodeRef.current.textContent = isFloat
              ? val.toFixed(1)
              : Math.round(val).toString();
          }
        },
      });
      return controls.stop;
    }
  }, [inView, value, isFloat]);

  return <span ref={nodeRef}>0</span>;
}

const HorizontalRule = () => (
  <motion.div
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    className="h-px w-full bg-[#111111] origin-left"
  />
);

function ProjectRow({
  num,
  title,
  year,
  statValue,
  statPrefix,
  statSuffix,
  statLabel,
  isFloat,
}: {
  num: string;
  title: string;
  year: string;
  statValue: number;
  statPrefix: string;
  statSuffix: string;
  statLabel: string;
  isFloat?: boolean;
}) {
  return (
    <motion.div className="group relative border-b border-[#111111] bg-[#ffffff] cursor-crosshair overflow-hidden">
      <div className="absolute inset-0 bg-[#ff3d2e] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0" />
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-8 py-10 md:py-16 group-hover:text-[#ffffff] transition-colors duration-300">
        <div className="flex md:flex-col justify-between items-start">
          <span className="text-2xl md:text-4xl font-black tracking-tighter">
            {num}
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-medium mt-2 md:mt-0">
            {year}
          </span>
        </div>
        <div className="flex items-center">
          <h4 className="text-4xl md:text-[5vw] font-black uppercase tracking-tighter leading-none">
            {title}
          </h4>
        </div>
        <div className="flex flex-col justify-end items-start md:items-end gap-1 text-left md:text-right mt-4 md:mt-0">
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-60 group-hover:opacity-100 transition-opacity">
            Impact
          </span>
          <div className="text-4xl md:text-5xl font-black tracking-tighter whitespace-nowrap">
            {statPrefix}
            <Counter value={statValue} isFloat={isFloat} />
            {statSuffix}
          </div>
          <div className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em]">
            {statLabel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SwissSystem() {
  return (
    <div
      className="min-h-screen bg-[#ffffff] text-[#111111] selection:bg-[#ff3d2e] selection:text-[#ffffff]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
      `}</style>

      {/* Top Nav */}
      <nav className="flex justify-between items-center px-4 md:px-8 py-6">
        <div className="w-4 h-4 bg-[#ff3d2e]" /> {/* Accent square */}
        <div className="text-[10px] uppercase tracking-[0.2em] font-medium">
          System 01 &copy; 2024
        </div>
      </nav>

      <HorizontalRule />

      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 px-4 md:px-8 pt-24 pb-32 md:py-48">
        <div className="col-span-1 md:col-span-3 flex flex-col uppercase text-[10px] md:text-xs tracking-[0.25em] font-medium leading-[2] text-[#111111]">
          <span>Alex Chen</span>
          <span className="opacity-50">Principal</span>
          <span className="opacity-50">Product Designer</span>
        </div>
        <div className="col-span-1 md:col-span-9">
          <h1 className="text-[14vw] md:text-[9.5vw] font-black leading-[0.8] tracking-tighter uppercase break-words text-[#111111]">
            I design
            <br />
            products
            <br />
            that feel
            <br />
            <span className="text-[#ff3d2e]">inevitable.</span>
          </h1>
        </div>
      </section>

      <HorizontalRule />

      {/* Work Section */}
      <section className="flex flex-col">
        <div className="flex flex-col px-4 md:px-8 pt-24 md:pt-48 pb-8">
          <div className="flex items-end gap-6 md:gap-12">
            <h2 className="text-[25vw] md:text-[15vw] font-black leading-[0.75] tracking-tighter text-[#111111]">
              01
            </h2>
            <h3 className="uppercase text-sm md:text-xl tracking-[0.3em] font-medium pb-2 md:pb-6">
              Selected Works
            </h3>
          </div>
        </div>

        <HorizontalRule />

        <div className="flex flex-col">
          <ProjectRow
            num="001"
            title="Compass"
            year="2024"
            statValue={140}
            statPrefix="+"
            statSuffix="%"
            statLabel="Conversion"
          />
          <ProjectRow
            num="002"
            title="Meridian"
            year="2023"
            statValue={2.5}
            isFloat={true}
            statPrefix=""
            statSuffix="M"
            statLabel="Users Reached"
          />
          <ProjectRow
            num="003"
            title="Atlas"
            year="2022"
            statValue={45}
            statPrefix="-"
            statSuffix="%"
            statLabel="Latency drop"
          />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="flex flex-col pb-48">
        <div className="flex flex-col px-4 md:px-8 pt-24 md:pt-48 pb-8">
          <div className="flex items-end gap-6 md:gap-12">
            <h2 className="text-[25vw] md:text-[15vw] font-black leading-[0.75] tracking-tighter text-[#111111]">
              02
            </h2>
            <h3 className="uppercase text-sm md:text-xl tracking-[0.3em] font-medium pb-2 md:pb-6">
              Philosophy
            </h3>
          </div>
        </div>

        <HorizontalRule />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 px-4 md:px-8 py-16 md:py-24">
          <div className="col-span-1 md:col-span-3">
            <div className="uppercase text-[10px] tracking-[0.25em] font-medium">
              The System
            </div>
          </div>
          <div className="col-span-1 md:col-span-8">
            <p className="text-2xl md:text-4xl font-normal leading-[1.15] tracking-tight">
              Form follows function. The grid is absolute. Data dictates design.
              A great product doesn't need decoration; its structure is its
              aesthetic. By removing the unnecessary, the essential speaks with
              absolute clarity.
            </p>
          </div>
        </div>
      </section>

      <HorizontalRule />

      {/* Footer */}
      <footer className="grid grid-cols-1 md:grid-cols-12 gap-8 px-4 md:px-8 py-12 bg-[#111111] text-[#ffffff]">
        <div className="col-span-1 md:col-span-3 flex flex-col uppercase text-[10px] tracking-[0.25em] font-medium leading-[2]">
          <span>Available for</span>
          <span className="opacity-50">Select Opportunities</span>
          <span className="opacity-50">2025</span>
        </div>
        <div className="col-span-1 md:col-span-6 flex items-center">
          <a
            href="mailto:hello@example.com"
            className="text-3xl md:text-6xl font-black tracking-tighter uppercase hover:text-[#ff3d2e] transition-colors"
          >
            Initiate Contact
          </a>
        </div>
        <div className="col-span-1 md:col-span-3 flex md:justify-end items-end mt-12 md:mt-0">
          <div className="uppercase text-[10px] tracking-[0.2em] font-medium opacity-50">
            Grid System Active
          </div>
        </div>
      </footer>
    </div>
  );
}
