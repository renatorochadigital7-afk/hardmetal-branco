import { Facebook, MapPin, Phone } from "lucide-react";
import {
  COMPANY,
  MAPS_DIRECTIONS_URL,
  NAV_LINKS,
  trackPhoneCall,
  trackLead,
  whatsappLink,
} from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-steel-900">
      <div className="hazard h-1 w-full opacity-80" />
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <span className="inline-block rounded-md bg-white px-2.5 py-2">
            <img
              src="/images/logo.webp"
              alt="Hard Metal Serralheria"
              width={980}
              height={290}
              loading="lazy"
              className="h-11 w-auto"
            />
          </span>
          <p className="mt-5 max-w-md text-steel-400">
            Serralheria em Porto Alegre há mais de 26 anos. Portões, grades, janelas,
            escadas, guarda-corpos, portas de aço, estruturas metálicas e mezaninos sob
            medida.
          </p>
          <a
            href={COMPANY.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-steel-200 transition-colors hover:text-lime"
          >
            <Facebook className="size-5" /> Facebook
          </a>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-widest text-white">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-steel-400 transition-colors hover:text-lime">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold uppercase tracking-widest text-white">
            Contato
          </h3>
          <ul className="mt-4 space-y-3 text-steel-400">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLead("whatsapp", "footer")}
                className="font-semibold text-[#37E078] transition-colors hover:text-[#7DF5A3]"
              >
                WhatsApp: {COMPANY.phonePrimaryDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:${COMPANY.phoneFixedE164}`} className="hover:text-lime">
                Fixo: {COMPANY.phoneFixedDisplay}
              </a>
            </li>
            <li>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime"
              >
                {COMPANY.street}
                <br />
                {COMPANY.district} · {COMPANY.city} - {COMPANY.state}
                <br />
                CEP {COMPANY.cep}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm text-steel-600 sm:flex-row">
          <p>© {new Date().getFullYear()} Hard Metal Serralheria · Porto Alegre - RS</p>
          <p>Portões · Grades · Escadas · Sacadas · Estruturas metálicas</p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- */
/* Floating contact actions                                          */
/* ---------------------------------------------------------------- */

export function FloatingActions() {
  return (
    <>
      {/* Desktop floating WhatsApp (copiado do site renatorochadigital.com) */}
      <a
        className="whatsapp-float hidden lg:flex"
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackLead("whatsapp", "botao-flutuante")}
        aria-label="Fale com um especialista pelo WhatsApp"
      >
        <span aria-hidden="true" className="whatsapp-soft-ring" />
        <img alt="WhatsApp" src="/images/logo-whatsapp.png" width={24} height={24} />
        <span className="whatsapp-tooltip">Pedir orçamento no WhatsApp</span>
      </a>

      {/* Mobile sticky action bar; the separate pulsing button is desktop-only. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-[#25D366]/50 bg-steel-950/95 shadow-[0_-4px_18px_rgba(37,211,102,0.16)] backdrop-blur-xl lg:hidden">
        <a
          href={`tel:${COMPANY.phonePrimaryE164}`}
          onClick={() => trackPhoneCall("barra-mobile")}
          className="flex flex-col items-center gap-1 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white"
        >
          <Phone className="size-5 text-lime" />
          Ligar
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead("whatsapp", "barra-mobile")}
          className="flex flex-col items-center gap-1 bg-[#25D366] py-2.5 font-display text-xs font-bold uppercase tracking-wider text-steel-950 transition-colors hover:bg-[#37E078] active:bg-[#1FB85A]"
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white"
        >
          <MapPin className="size-5 text-lime" />
          Como chegar
        </a>
      </div>
    </>
  );
}
