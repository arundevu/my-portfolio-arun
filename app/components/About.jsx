'use client';

import Image from "next/image";
import { assets, infoList, toolsData } from "@/assets/assets";
import { Reveal, SectionHeading } from "./ui";

const About = () => {
  return (
    <section id="about" className="container-editorial scroll-mt-20 py-24 lg:py-36">
      <SectionHeading
        number="01"
        eyebrow="About me"
        title={
          <>
            Design-minded engineer,{" "}
            <em className="font-normal italic text-accent">detail-obsessed</em>.
          </>
        }
      />

      <div className="grid items-start gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[400px] lg:mx-0">
          <div className="relative border border-line bg-surface/60 p-2.5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={assets.arun_profile}
                alt="Arun Devu"
                fill
                sizes="(max-width: 1024px) 90vw, 380px"
                className="object-cover object-top saturate-[0.85] transition-[filter,transform] duration-700 hover:saturate-100 hover:scale-[1.02]"
              />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-muted">
            <span className="h-px w-6 bg-accent" />
            Based in Chennai, India
          </div>
        </Reveal>

        <div>
          <Reveal delay={0.1}>
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-light leading-[1.35] text-ink">
              I build mobile and web applications where{" "}
              <em className="italic text-accent">clean architecture</em> meets a
              considered user experience.
            </p>
            <p className="mt-6 max-w-2xl text-[14px] leading-[1.95] text-muted">
              Frontend and Mobile Developer with 4+ years of experience in React
              Native, React.js, and Angular. Skilled in building scalable
              applications, API integrations, and real-time features. Strong focus
              on performance optimization, clean architecture, and delivering
              high-quality user experiences.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <ul className="border-t border-line">
              {infoList.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="grid grid-cols-[36px_1fr] items-start gap-4 border-b border-line py-5 sm:grid-cols-[48px_1fr] sm:gap-6"
                >
                  <span className="pt-1.5 text-[10px] tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[23px] font-normal leading-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="eyebrow text-muted">Tools I use</span>
              <span className="h-px w-8 bg-line" />
            </div>
            <ul className="flex flex-wrap items-center gap-3">
              {toolsData.map((tool, index) => (
                <li
                  key={index}
                  className="flex h-12 w-12 items-center justify-center border border-line bg-surface/40 transition-colors duration-300 hover:border-accent"
                >
                  <Image
                    src={tool}
                    alt="Development tool"
                    width={26}
                    height={26}
                    className="h-6 w-6 object-contain opacity-75 transition-opacity duration-300 hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
