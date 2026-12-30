'use client';

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Reveal } from "./ui";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "9888ed5d-49ee-42e9-9a14-d5810b96ffd4");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Thank you — your message has been sent.");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line bg-surface/40 py-24 lg:py-36"
    >
      <div className="container-editorial grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="eyebrow">04</span>
            <span className="h-px w-10 bg-line" />
            <span className="eyebrow text-muted">Contact</span>
          </div>

          <h2 className="section-title mt-6">
            Let&apos;s begin a{" "}
            <em className="font-normal italic text-accent">conversation</em>.
          </h2>

          <p className="mt-6 max-w-md text-[14px] leading-[1.95] text-muted">
            I&apos;d love to hear from you. Whether you have a project in mind, an
            opportunity to discuss, or simply want to connect, feel free to reach
            out.
          </p>

          <div className="mt-10 border-t border-line pt-7">
            <span className="eyebrow text-muted">Direct email</span>
            <a
              href="mailto:arundevu1803@gmail.com"
              className="mt-2 inline-block font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-light text-ink transition-colors duration-300 hover:text-accent"
            >
              arundevu1803@gmail.com
            </a>
          </div>

          <div className="mt-8 flex items-center gap-7">
            <a
              href="https://github.com/arundevu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-accent"
            >
              GitHub <ArrowUpRight />
            </a>
            <a
              href="https://www.linkedin.com/in/arun-devu-3247032b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-accent"
            >
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="lg:pt-14">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow text-muted">
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Jane Doe"
                  required
                  className="field-underline mt-2"
                />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow text-muted">
                  Your email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="jane@company.com"
                  required
                  className="field-underline mt-2"
                />
              </div>
            </div>

            <div className="mt-8">
              <label htmlFor="message" className="eyebrow text-muted">
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                required
                className="field-underline mt-2 resize-none"
              />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn-primary cursor-pointer">
                Send message <ArrowRight />
              </button>
              {result && (
                <p role="status" className="text-[13px] text-accent">
                  {result}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
