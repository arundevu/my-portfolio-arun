'use client';

import Image from "next/image";
import { assets } from "@/assets/assets";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, DownloadIcon } from "./ui";

const highlights = [
  { value: "04+", label: "Years of experience" },
  { value: "05+", label: "Products shipped" },
  { value: "IN", label: "Chennai, India" },
];

const Header = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-20"
    >
      {/* Quiet ambient light in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[720px] w-[720px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(147,117,75,0.16) 0%, rgba(147,117,75,0) 68%)",
        }}
      />

      <div className="container-editorial relative grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-accent" />
            <span className="eyebrow">React Native &amp; Frontend Engineer</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[clamp(4rem,9vw,7.25rem)] font-light leading-[0.92] tracking-[-0.03em] text-ink"
          >
            Arun <em className="font-normal italic text-accent">Devu</em>
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl font-display text-[clamp(1.45rem,2.5vw,2rem)] font-light leading-[1.3] text-ink"
          >
            Crafting considered, high-performance mobile and web experiences.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-[14px] leading-[1.9] text-muted"
          >
            Four-plus years building scalable applications in React Native, React.js
            and Angular — from authentication and ledger systems to real-time
            analytics and thoughtful interfaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <a href="#contact" className="btn-primary">
              Get in touch <ArrowRight />
            </a>
            <a
              href="/Arun_Devu.pdf"
              download
              className="group inline-flex items-center gap-2.5 border-b border-line pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Résumé
              <DownloadIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="mt-14 grid max-w-lg grid-cols-3 border-t border-line pt-7"
          >
            {highlights.map(({ value, label }) => (
              <div key={label} className="pr-4">
                <div className="font-display text-3xl font-light text-ink sm:text-4xl">
                  {value}
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Framed editorial portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px] lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 hidden h-full w-full border border-accent/40 sm:block"
          />
          <div className="relative border border-line bg-surface/60 p-2.5 sm:p-3">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={assets.arun_image}
                alt="Portrait of Arun Devu"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top saturate-[0.85] transition-[filter,transform] duration-700 hover:saturate-100 hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-[9px] uppercase tracking-[0.22em] text-muted">
              <span>Arun Devu</span>
              <span className="flex items-center gap-1.5 text-accent">
                Portfolio <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[9px] uppercase tracking-[0.26em] text-muted transition-colors hover:text-accent lg:flex"
      >
        Scroll
        <span className="h-10 w-px bg-line" />
      </a>
    </section>
  );
};

export default Header;
