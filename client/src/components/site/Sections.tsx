import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Factory,
  Hammer,
  MapPin,
  MessageSquare,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import {
  COMPANY,
  SERVICES,
  serviceQuoteMessage,
  trackLead,
  trackPhoneCall,
  whatsappLink,
} from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      {...reveal}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <span className="eyebrow">
        <span className="h-px w-8 bg-lime" />
        {eyebrow}
      </span>
      <h2 className="section-title mt-4 text-white">
        {title} {accent && <span className="text-lime">{accent}</span>}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-steel-400">{text}</p>}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- */
/* Trust marquee                                                     */
/* ---------------------------------------------------------------- */

const TRUST = [
  { icon: Factory, label: "+26 anos de experiência" },
  { icon: Hammer, label: "Fabricação própria" },
  { icon: Ruler, label: "Tudo sob medida" },
  { icon: ShieldCheck, label: "Alta durabilidade" },
  { icon: Clock, label: "Pontualidade na entrega" },
  { icon: Truck, label: "Atendimento em Porto Alegre e região" },
];

export function TrustBar() {
  const items = [...TRUST, ...TRUST];
  return (
    <div className="relative z-10 border-y border-white/10 bg-lime text-steel-950">
      <div className="flex overflow-hidden py-3.5">
        <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
          {items.map((item, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold uppercase tracking-wider"
            >
              <item.icon className="size-5" strokeWidth={2.5} />
              {item.label}
              <span className="ml-6 size-1.5 rotate-45 bg-steel-950" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Services                                                          */
/* ---------------------------------------------------------------- */

export function Services() {
  return (
    <section id="servicos" className="relative bg-steel-950 py-24 sm:py-32">
      <div className="rivets pointer-events-none absolute inset-y-0 left-0 w-6 opacity-40" />
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="O que fabricamos"
            title="Serralheria completa para sua"
            accent="obra ou casa"
            text="Do portão da frente à estrutura do mezanino: projetamos, fabricamos e instalamos com materiais de alta qualidade e acabamento impecável."
          />
          <motion.a
            {...reveal}
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("whatsapp", "servicos-topo")}
            className="inline-flex shrink-0 items-center gap-3 self-start rounded-md bg-[#25D366] px-6 py-3.5 font-display text-lg font-bold uppercase tracking-wide text-steel-950 shadow-[0_6px_20px_rgba(37,211,102,0.28)] transition-all hover:bg-[#37E078] hover:shadow-[0_8px_26px_rgba(37,211,102,0.4)] active:scale-[0.98] lg:self-auto"
          >
            <WhatsAppIcon className="size-5" /> Falar com especialista
          </motion.a>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.id}
              {...reveal}
              transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
              className={`group relative isolate flex flex-col overflow-hidden rounded-xl border border-white/10 bg-steel-850 ${
                service.featured ? "sm:row-span-1 lg:row-span-1" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-steel-850 via-steel-850/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded bg-steel-950/80 px-2.5 py-1 font-display text-sm font-bold uppercase tracking-widest text-lime backdrop-blur">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-3xl font-bold uppercase text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-steel-600">
                  {service.short}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-sm font-medium text-steel-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(serviceQuoteMessage(service.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead("whatsapp", service.id)}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 pt-3 font-display text-lg font-bold uppercase tracking-wide text-steel-950 shadow-[0_4px_14px_rgba(37,211,102,0.2)] transition-all hover:gap-3 hover:bg-[#37E078] hover:shadow-[0_6px_20px_rgba(37,211,102,0.35)] active:scale-[0.98]"
                >
                  Orçar {service.title.split(" ")[0].toLowerCase()}
                  <ArrowRight className="size-5" />
                </a>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Process                                                           */
/* ---------------------------------------------------------------- */

const STEPS = [
  {
    icon: MessageSquare,
    title: "Fale com a gente",
    text: "Mande uma mensagem no WhatsApp ou ligue. Conte o que precisa e envie fotos, se tiver.",
  },
  {
    icon: Ruler,
    title: "Medição e orçamento",
    text: "Avaliamos o local, tiramos as medidas e apresentamos um orçamento claro, sem surpresas.",
  },
  {
    icon: Wrench,
    title: "Fabricação própria",
    text: "Produzimos em nossa serralheria com componentes de alta qualidade e acabamento impecável.",
  },
  {
    icon: BadgeCheck,
    title: "Entrega e instalação",
    text: "Instalamos no prazo combinado, para residências, condomínios, edifícios e empresas.",
  },
];

export function Process() {
  return (
    <section id="processo" className="bg-brushed relative overflow-hidden py-24 sm:py-32">
      <div className="spark-glow pointer-events-none absolute -right-40 top-10 size-[560px] opacity-50" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato à"
          accent="instalação"
          text="Um processo simples e transparente, pensado para você não perder tempo."
        />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className="group relative bg-steel-900 p-7 transition-colors hover:bg-steel-850"
            >
              <span className="font-display text-7xl font-bold leading-none text-white/[0.06] transition-colors group-hover:text-lime/15">
                0{i + 1}
              </span>
              <step.icon className="mt-2 size-8 text-lime" strokeWidth={1.75} />
              <h3 className="mt-5 font-display text-2xl font-bold uppercase text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-steel-600">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* About                                                             */
/* ---------------------------------------------------------------- */

const CLIENTS = [
  "Residências",
  "Construtoras",
  "Engenheiros",
  "Arquitetos",
  "Edifícios residenciais e comerciais",
  "Condomínios",
  "Empresas",
];

export function About() {
  return (
    <section id="sobre" className="bg-steel-950 py-24 sm:py-32">
      <div className="container grid items-center gap-14 lg:grid-cols-12">
        <motion.div {...reveal} className="relative lg:col-span-5">
          <div className="clip-notch-tr relative overflow-hidden rounded-xl">
            <img
              src="/images/soldador-700.webp"
              alt="Soldador da Hard Metal trabalhando com equipamento de proteção"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-steel-950/70 to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-3 rounded-xl bg-lime p-5 text-steel-950 shadow-2xl sm:-right-6">
            <span className="block font-display text-6xl font-bold leading-none">26+</span>
            <span className="font-display text-lg font-semibold uppercase tracking-wider">
              anos no ramo
            </span>
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Quem somos"
            title="Qualidade, durabilidade e"
            accent="design arrojado"
          />
          <motion.div {...reveal} className="mt-6 space-y-5 text-lg leading-relaxed text-steel-200">
            <p>
              A <strong className="text-white">Serralheria Hard Metal</strong> atua há mais de 26
              anos em {COMPANY.city}, especializada na produção de portões de ferro, portas de
              aço, grades, janelas, guarda-corpos, escadas, estruturas metálicas e mezaninos.
            </p>
            <p className="text-steel-400">
              Nosso destaque vem do alto padrão de fabricação: produtos duráveis, aliados à
              beleza de um design arrojado e acabamento impecável. Atendemos sempre com
              componentes de alta qualidade, com nome de respeito e pontualidade acima de tudo.
            </p>
          </motion.div>

          <motion.div {...reveal} className="mt-8 rounded-xl border-l-4 border-lime bg-steel-850 p-6">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-lime">
              Nossa visão
            </h3>
            <p className="mt-2 text-steel-200">
              Ser empresa de referência, reconhecida como a melhor opção por clientes,
              colaboradores, comunidade, fornecedores e investidores, devido à qualidade de nossos
              produtos, serviços e relacionamento.
            </p>
          </motion.div>

          <motion.div {...reveal} className="mt-8">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-steel-400">
              Atendemos
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CLIENTS.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-white"
                >
                  <BadgeCheck className="size-4 text-lime" />
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Mid-page CTA band                                                 */
/* ---------------------------------------------------------------- */

export function CtaBand() {
  return (
    <section id="orcamento" className="relative overflow-hidden bg-lime py-12 text-steel-950 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display text-[16rem] font-bold uppercase leading-none text-steel-950/[0.06] sm:text-[22rem]"
      >
        HM
      </div>
      <div className="container relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold uppercase leading-[0.95] sm:text-6xl">
            Orçamento rápido e sem compromisso
          </h2>
          <p className="mt-3 max-w-2xl text-lg font-medium text-steel-950/80">
            Conte o que você precisa: respondemos pelo WhatsApp e agendamos a medição.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLead("whatsapp", "faixa-cta")}
            className="inline-flex items-center justify-center gap-3 rounded-md bg-[#25D366] px-7 py-4 font-display text-xl font-bold uppercase tracking-wide text-steel-950 shadow-[0_6px_20px_rgba(10,12,13,0.18)] transition-all hover:bg-[#37E078] active:scale-[0.98]"
          >
            <WhatsAppIcon className="size-6" />
            Chamar no WhatsApp
          </a>
          <a
            href={`tel:${COMPANY.phonePrimaryE164}`}
            onClick={() => trackPhoneCall("faixa-cta")}
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-steel-950 px-7 py-4 font-display text-xl font-bold uppercase tracking-wide text-steel-950 transition-all hover:bg-steel-950 hover:text-lime"
          >
            <Phone className="size-5" /> Ligar agora
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Location                                                          */
/* ---------------------------------------------------------------- */

export function Location() {
  return (
    <section id="localizacao" className="bg-brushed py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Onde estamos"
          title="Serralheria no bairro"
          accent="Teresópolis, POA"
          text="Atendemos toda Porto Alegre e região. Venha conhecer nossa oficina ou combine a medição em sua obra."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <motion.div {...reveal} className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-steel-900">
              <iframe
                title="Mapa da Hard Metal Serralheria em Porto Alegre"
                src="https://www.google.com/maps?q=Rua%20Prof.%20Carvalho%20de%20Freitas,%20519,%20Teres%C3%B3polis,%20Porto%20Alegre%20-%20RS&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full grayscale-[0.6] contrast-125 sm:h-[460px]"
              />
            </div>
          </motion.div>
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <InfoCard
              icon={MapPin}
              title="Endereço"
              lines={[
                COMPANY.street,
                `${COMPANY.district} · ${COMPANY.city} - ${COMPANY.state}`,
                `CEP ${COMPANY.cep}`,
              ]}
              action={{ label: "Ver rota no Google Maps", href: MAPS_ROUTE }}
              external
            />
            <InfoCard
              icon={WhatsAppIcon}
              title="WhatsApp"
              lines={[COMPANY.phonePrimaryDisplay]}
              action={{
                label: "Chamar agora",
                href: whatsappLink(),
                onClick: () => trackLead("whatsapp", "localizacao"),
              }}
              external
            />
            <InfoCard
              icon={ShieldCheck}
              title="Telefone fixo"
              lines={[COMPANY.phoneFixedDisplay]}
              action={{
                label: "Ligar",
                href: `tel:${COMPANY.phoneFixedE164}`,
                onClick: () => trackPhoneCall("localizacao-fixo"),
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const MAPS_ROUTE =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city} - ${COMPANY.state}`
  );

type InfoCardProps = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
  action: { label: string; href?: string; onClick?: () => void };
  external?: boolean;
};

function InfoCard({ icon: Icon, title, lines, action, external }: InfoCardProps) {
  const content = (
    <>
      <span
        className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${
          title === "WhatsApp"
            ? "bg-[#25D366] text-steel-950 shadow-[0_4px_14px_rgba(37,211,102,0.25)]"
            : "bg-lime/10 text-lime"
        }`}
      >
        <Icon className="size-6" />
      </span>
      <div className="flex-1">
        <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-steel-400">
          {title}
        </h3>
        {lines.map((l) => (
          <p key={l} className="text-lg font-medium text-white">
            {l}
          </p>
        ))}
        <span
          className={`mt-3 inline-flex items-center gap-1.5 font-display text-base font-bold uppercase tracking-wide ${
            title === "WhatsApp" ? "text-[#37E078]" : "text-lime"
          }`}
        >
          {action.label} <ArrowRight className="size-4" />
        </span>
      </div>
    </>
  );
  const cls =
    "flex gap-4 rounded-xl border border-white/10 bg-steel-900 p-5 transition-colors hover:border-lime/50 hover:bg-steel-850";
  if (action.href) {
    return (
      <a href={action.href} onClick={action.onClick} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={action.onClick} className={`${cls} text-left`}>
      {content}
    </button>
  );
}
