import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import {
  COMPANY,
  NAV_LINKS,
  trackLead,
  trackPhoneCall,
  whatsappLink,
} from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const SLIDES = [
  { src: "/images/sacada-corrimao-1600.webp", alt: "Sacada com guarda-corpo metálico" },
  { src: "/images/portao-deslizante-1600.webp", alt: "Portão social e deslizante de ferro" },
  { src: "/images/escada-escritorio-1600.webp", alt: "Escada com corrimão metálico" },
  { src: "/images/estrutura-metalica-1600.webp", alt: "Estrutura metálica de cobertura" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (window.location.hash !== href) window.history.pushState(null, "", href);
    setOpen(false);

    window.setTimeout(
      () => {
        target?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      },
      open ? 300 : 0
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-steel-950/85 backdrop-blur-xl"
          : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <div className="container flex h-18 items-center justify-between gap-4 py-3 lg:h-20">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Hard Metal Serralheria — início">
          <span className="rounded-md bg-white px-2 py-1.5 shadow-lg shadow-black/40">
            <img
              src="/images/logo.webp"
              alt="Hard Metal Serralheria"
              width={980}
              height={290}
              className="h-9 w-auto sm:h-10"
            />
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => navigateToSection(event, link.href)}
              className="rounded-md px-3 py-2 font-display text-base font-medium uppercase tracking-wider text-steel-200 transition-colors hover:text-lime"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${COMPANY.phonePrimaryE164}`}
            onClick={() => trackPhoneCall("header")}
            className="flex items-center gap-2 font-display text-lg font-semibold tracking-wide text-white transition-colors hover:text-lime"
          >
            <Phone className="size-4 text-lime" />
            {COMPANY.phonePrimaryDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("whatsapp", "header")}
            className="inline-flex items-center gap-2 rounded-md bg-lime px-5 py-2.5 font-display text-base font-bold uppercase tracking-wide text-steel-950 transition-all hover:bg-lime-bright hover:shadow-[0_0_30px_rgba(183,211,46,0.35)]"
          >
            <WhatsAppIcon className="size-5" />
            Orçamento
          </a>
        </div>

        <button
          type="button"
          className="rounded-md border border-lime bg-lime p-2 text-steel-950 shadow-lg shadow-black/40 transition-colors hover:border-lime-bright hover:bg-lime-bright lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-steel-950/95 lg:hidden"
            aria-label="Menu mobile"
          >
            <div className="container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => navigateToSection(event, link.href)}
                  className="border-b border-white/5 py-3 font-display text-xl font-semibold uppercase tracking-wider text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${COMPANY.phonePrimaryE164}`}
                  onClick={() => trackPhoneCall("header-mobile")}
                  className="flex items-center justify-center gap-2 rounded-md border border-white/20 py-3 font-display font-semibold uppercase text-white"
                >
                  <Phone className="size-4 text-lime" /> Ligar
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    setOpen(false);
                    trackLead("whatsapp", "header-mobile");
                  }}
                  className="flex items-center justify-center gap-2 rounded-md bg-lime py-3 font-display font-bold uppercase text-steel-950"
                >
                  <WhatsAppIcon className="size-5" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-start overflow-hidden pb-16 pt-20 sm:items-end sm:pb-20 sm:pt-32 lg:items-center lg:pb-24"
    >
      {/* Slideshow background */}
      <div className="absolute inset-0 -z-20">
        {SLIDES.map((slide, i) => (
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={i === 0 ? slide.alt : ""}
            aria-hidden={i !== 0}
            fetchPriority={i === 0 ? "high" : "low"}
            initial={false}
            animate={{ opacity: index === i ? 1 : 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className={`absolute inset-0 size-full object-cover ${
              index === i ? "animate-kenburns" : ""
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-steel-950 via-steel-950/80 to-steel-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-steel-950 via-transparent to-steel-950/60" />
        <div className="spark-glow absolute -left-40 bottom-0 size-[620px] opacity-70" />
        <div className="hazard absolute bottom-0 left-0 h-1.5 w-full opacity-80" />
      </div>

      <div className="container relative">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-2 flex flex-wrap items-center gap-3 sm:mb-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-lime/10 px-4 py-1.5 text-sm font-semibold text-lime">
              <span className="size-2 animate-pulse rounded-full bg-lime" />
              Serralheria em Porto Alegre · há mais de 26 anos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-[3.1rem] font-bold uppercase leading-[0.9] text-lime-bright sm:text-7xl lg:text-[6.5rem]"
          >
            Portões, grades, escadas e{" "}
            <span className="text-lime">estruturas metálicas</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-3 max-w-xl text-lg leading-relaxed text-steel-200 sm:mt-8 sm:text-xl"
          >
            Fabricação própria e sob medida, com design arrojado, acabamento de
            qualidade e pontualidade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-3 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center"
          >
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLead("whatsapp", "hero")}
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-lime px-7 py-4 font-display text-xl font-bold uppercase tracking-wide text-steel-950 shadow-[0_10px_40px_-10px_rgba(183,211,46,0.6)] transition-all hover:bg-lime-bright hover:shadow-[0_10px_50px_-5px_rgba(183,211,46,0.7)] active:scale-[0.98]"
            >
              <WhatsAppIcon className="size-6 transition-transform group-hover:scale-110" />
              Pedir orçamento no WhatsApp
            </a>
            <a
              href={`tel:${COMPANY.phonePrimaryE164}`}
              onClick={() => trackPhoneCall("hero")}
              className="inline-flex items-center justify-center gap-3 rounded-md border border-white/25 bg-white/5 px-7 py-4 font-display text-xl font-semibold uppercase tracking-wide text-white backdrop-blur transition-all hover:border-lime hover:text-lime"
            >
              <Phone className="size-5" />
              {COMPANY.phonePrimaryDisplay}
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-3 text-base font-medium text-steel-200 sm:mt-6"
          >
            Atendemos Porto Alegre e região · Orçamento rápido, sem compromisso
          </motion.p>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 right-5 z-10 hidden gap-2 sm:flex lg:right-10">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ver foto ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              index === i ? "w-10 bg-lime" : "w-4 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
