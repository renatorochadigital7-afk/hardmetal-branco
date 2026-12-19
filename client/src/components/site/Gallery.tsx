import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GALLERY, GALLERY_CATEGORIES, trackLead, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function Gallery() {
  const [filter, setFilter] = useState<(typeof GALLERY_CATEGORIES)[number]>("Todos");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "Todos" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter]
  );

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) =>
      setActive((cur) => (cur === null ? cur : (cur + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <section id="galeria" className="relative bg-steel-950 py-24 sm:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="eyebrow">
              <span className="h-px w-8 bg-lime" />
              Obras realizadas
            </span>
            <h2 className="section-title mt-4 text-white">
              Trabalhos que falam <span className="text-lime">por nós</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar obras">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`rounded-md px-4 py-2 font-display text-base font-semibold uppercase tracking-wider transition-all ${
                  filter === cat
                    ? "bg-lime text-steel-950"
                    : "border border-white/10 text-steel-200 hover:border-lime/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.button
                layout
                key={item.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                type="button"
                onClick={() => setActive(i)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 text-left"
                aria-label={`Ampliar foto: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i % 5 === 0 ? "aspect-[4/3]" : i % 3 === 0 ? "aspect-square" : "aspect-[3/2]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-lime">
                      {item.category}
                    </span>
                    <p className="gallery-caption font-display text-xl font-bold uppercase leading-tight text-white">
                      {item.caption}
                    </p>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-lime group-hover:text-steel-950">
                    <Expand className="size-4" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-white/10 bg-steel-850 p-6 sm:flex-row">
          <p className="text-lg text-steel-200">
            Gostou do que viu? Faça algo parecido na sua casa ou empresa.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("whatsapp", "galeria")}
            className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-steel-950 shadow-[0_6px_20px_rgba(37,211,102,0.25)] transition-all hover:bg-[#37E078] hover:shadow-[0_8px_24px_rgba(37,211,102,0.38)] active:scale-[0.98]"
          >
            <WhatsAppIcon className="size-5" /> Quero um orçamento
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && items[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={items[active].caption}
          >
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-lime hover:text-steel-950"
              aria-label="Fechar"
            >
              <X className="size-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white hover:bg-lime hover:text-steel-950 sm:left-6"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="size-7" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-md bg-white/10 text-white hover:bg-lime hover:text-steel-950 sm:right-6"
              aria-label="Próxima foto"
            >
              <ChevronRight className="size-7" />
            </button>
            <motion.figure
              key={items[active].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[88vh] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={items[active].src}
                alt={items[active].alt}
                className="max-h-[80vh] w-auto rounded-lg object-contain"
              />
              <figcaption className="gallery-caption mt-3 text-center font-display text-xl uppercase tracking-wider text-white">
                {items[active].caption}
                <span className="ml-3 text-lime">
                  {active + 1}/{items.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
