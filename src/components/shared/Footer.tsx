import Link from "next/link";
import { Linkedin, Github, Instagram, MessageCircle, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SITE, FOUNDER } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-[#1B1B2A] bg-[#000000] pt-16 pb-8 text-white">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & Tagline */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#0066FF] text-black font-extrabold text-sm shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                MM
              </div>
              <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#F0F0FF]">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#9999BB]">
              Transforming businesses with AI-first innovation, scalable cloud software, and mission-critical engineering.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={FOUNDER.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={FOUNDER.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#F0F0FF]">
              Capabilities
            </h4>
            <ul className="space-y-3">
              {[
                "Enterprise Software",
                "Cloud & Web Architecture",
                "Intelligent Automation",
                "Autonomous AI Agents",
                "Predictive ML Pipelines",
                "Generative AI & LLMs",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Founder & Leadership */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#F0F0FF]">
              Founder &amp; CEO
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#founder"
                  className="text-sm text-cyan-300 font-medium transition-colors hover:text-white flex items-center gap-1.5"
                >
                  <span>Ashok (Founder Profile)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <a
                  href={FOUNDER.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF] flex items-center gap-1"
                >
                  <span>Founder Portfolio</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={FOUNDER.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF] flex items-center gap-1"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={FOUNDER.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF] flex items-center gap-1"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={FOUNDER.social.email}
                  className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]"
                >
                  Direct Email
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Navigation */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wider text-[#F0F0FF]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="#solutions" className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm text-[#9999BB] transition-colors hover:text-[#00E5FF]">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1B1B2A] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666688]">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="font-mono">Founded &amp; Engineered by Ashok.</p>
        </div>
      </Container>
    </footer>
  );
}
