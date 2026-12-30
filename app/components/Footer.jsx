import { ArrowUpRight } from "./ui";

const Footer = () => {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-editorial flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-4">
          <a href="#top" className="font-display text-[22px] tracking-[0.04em] text-ink">
            Arun Devu
          </a>
          <span className="h-4 w-px bg-line" />
          <p className="text-[11px] tracking-[0.06em] text-muted">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <ul className="flex items-center gap-7 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
          <li>
            <a
              href="https://github.com/arundevu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent"
            >
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/arun-devu-3247032b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent"
            >
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a
              href="mailto:arundevu1803@gmail.com"
              className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent"
            >
              Email <ArrowUpRight className="h-3 w-3" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
