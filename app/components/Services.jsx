'use client';

import { assets, experienceData } from "@/assets/assets";
import { Reveal, SectionHeading } from "./ui";

const Services = () => {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-line py-24 lg:py-36"
    >
      <div className="container-editorial">
        <SectionHeading
          number="02"
          eyebrow="Experience"
          title={
            <>
              Work that <em className="font-normal italic text-accent">speaks</em>{" "}
              for itself.
            </>
          }
          description="Frontend & Mobile Developer based in Chennai with 4+ years of experience specializing in React Native, React.js, and Angular."
        />

        <div className="border-t border-line">
          {experienceData.map(({ icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article className="group grid gap-3 border-b border-line px-2 py-7 transition-colors duration-500 hover:bg-surface/60 sm:px-4 md:grid-cols-[56px_1fr_auto] md:items-start md:gap-8">
                <span className="pt-2 text-[10px] tracking-[0.22em] text-accent">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-[26px] font-normal leading-snug text-ink transition-colors duration-300 group-hover:text-accent sm:text-[30px]">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.85] text-muted">
                    {description}
                  </p>
                </div>
                <span className="w-fit border border-line px-3 py-1 text-[9px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 group-hover:border-accent group-hover:text-accent md:mt-2">
                  {icon === assets.mobile_icon ? "Mobile" : "Web"}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
