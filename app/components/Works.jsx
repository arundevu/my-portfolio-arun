'use client';

import Image from "next/image";
import { workData } from "@/assets/assets";
import { ArrowUpRight, Reveal, SectionHeading } from "./ui";

const Works = () => {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-line py-24 lg:py-36"
    >
      <div className="container-editorial">
        <SectionHeading
          number="03"
          eyebrow="Selected work"
          title={
            <>
              A curated <em className="font-normal italic text-accent">portfolio</em>.
            </>
          }
          description="Projects that highlight my ability to build scalable mobile and web applications using React Native, React.js, and Angular with clean architecture and optimized performance."
        />

        <div className="grid gap-10 sm:grid-cols-2 lg:gap-12">
          {workData.map(({ title, description, bgImage }, index) => {
            const projectTitle = title || `Project 0${index + 1}`;
            const caption =
              description && !/^soon/i.test(description.trim())
                ? description
                : "Case study coming soon";

            return (
              <Reveal key={bgImage} delay={(index % 2) * 0.1}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
                    <Image
                      src={bgImage}
                      alt={projectTitle}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 560px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute top-4 left-4 border border-white/40 bg-ink/45 px-2.5 py-1 text-[9px] tracking-[0.22em] text-white backdrop-blur-sm">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-line pb-5">
                    <div>
                      <h3 className="font-display text-[27px] font-normal leading-tight text-ink transition-colors duration-300 group-hover:text-accent">
                        {projectTitle}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-muted">{caption}</p>
                    </div>
                    {title && (
                      <a
                        href="https://furniture-webapp-front-end.vercel.app/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${projectTitle}`}
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-line text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                      >
                        <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Works;
