"use client";

import { IMG_URL } from "@/lib/site-data";
import type { ReactNode } from "react";

export const DZEN = "https://dzen.ru/poleznokopilka";

const SOCIAL = [
  { href: DZEN, label: "Дзен" },
  { href: "https://t.me/poleznokopilka", label: "Телеграм" },
  { href: "https://vk.com/poleznokopilkavk", label: "ВКонтакте" },
];

/* ---------- утилиты ---------- */

/** **жирный** → <strong> */
export function bold(x: string): ReactNode {
  const parts = x.split(/\*\*(.+?)\*\*/g);
  return parts.map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : p));
}

/* ---------- линейные значки ---------- */

const PATHS: Record<string, ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  doc: (
    <>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M5 19h14" />
    </>
  ),
  printer: (
    <>
      <path d="M7 8V4h10v4" />
      <path d="M7 17H5a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2" />
      <path d="M7 14h10v6H7z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v4l3 2" />
    </>
  ),
  save: (
    <>
      <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </>
  ),
  spark: <path d="M12 4v4M12 16v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8" />,
  leaf: (
    <>
      <path d="M5.5 18.5C5.5 11 10.5 6 19 5.5c-.5 8.5-5.5 13.5-11.5 13.5" />
      <path d="M5.5 18.5c2.5-4.5 5.5-7.5 9.5-9.5" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}

/** знак канала: красный круг с жёлтой галочкой */
export function MarkCircle({ size = 44 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center rounded-full shrink-0"
      style={{ width: size, height: size, background: "var(--kp-red)" }}
    >
      <span
        className="kp-head font-extrabold"
        style={{ color: "var(--kp-yellow)", fontSize: size * 0.55, lineHeight: 1 }}
      >
        ✓
      </span>
    </span>
  );
}

/* ---------- шапка ---------- */

const NAV = [
  { href: "#/", label: "Главная" },
  { href: "#/chek-listy", label: "Чек-листы" },
  { href: "#/o-kanale", label: "О канале" },
];

export function Header({ active }: { active: string }) {
  return (
    <header className="no-print sticky top-0 z-50 px-2 pt-3 sm:px-6">
      <div className="kp-bar mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 sm:gap-x-6 sm:px-5">
        <a href="#/" className="flex items-center gap-3">
          <img src={IMG_URL("logo.png")} alt="" className="h-11 w-11 rounded-xl object-cover" />
          <span className="leading-tight">
            <span className="kp-head block text-[14px] font-bold text-[#111] sm:text-[16px]">Копилка полезностей</span>
            <span className="hidden text-[12px] text-[#5B6356] sm:block">чек-листы для окна и огорода</span>
          </span>
        </a>
        <nav aria-label="Основная навигация" className="order-3 w-full sm:order-none sm:w-auto sm:ml-auto">
          <ul className="flex flex-wrap items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={active === n.href ? "page" : undefined}
                  className={`kp-head inline-flex rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    active === n.href
                      ? "bg-[#E4F7E7] text-[#111]"
                      : "text-[#5B6356] hover:bg-[#F4F0E6] hover:text-[#111]"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={DZEN}
          target="_blank"
          rel="noopener noreferrer"
          className="kp-btn kp-btn-green kp-btn-sm order-2 ml-auto whitespace-nowrap px-3.5 sm:order-none sm:ml-0 sm:px-[18px]"
        >
          <span className="sm:hidden">Дзен</span>
          <span className="hidden sm:inline">Мы в Дзене</span> <Icon name="arrow" size={16} />
        </a>
      </div>
    </header>
  );
}

/* ---------- подвал ---------- */

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E6E0D3] bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <a href="#/" className="flex items-center gap-3">
            <img src={IMG_URL("logo.png")} alt="" className="h-11 w-11 rounded-xl object-cover" />
            <span className="kp-head text-[16px] font-bold text-[#111]">Копилка полезностей</span>
          </a>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#5B6356]">
            Практичные заметки о саде, огороде и подоконнике — каждый день в Дзене.
          </p>
        </div>
        <div>
          <h2 className="kp-head text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#111]">Разделы</h2>
          <ul className="mt-3 space-y-2 text-[14.5px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-md text-[#3D4739] hover:text-[#111]">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="kp-head text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#111]">Канал</h2>
          <ul className="mt-3 space-y-2 text-[14.5px]">
            {SOCIAL.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md text-[#3D4739] hover:text-[#111]"
                >
                  {s.label} <Icon name="arrow" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-[#E6E0D3] px-4 py-4 text-[13px] text-[#5B6356] sm:px-6">
        <span>© 2026 Копилка полезностей</span>
        <a href={DZEN} target="_blank" rel="noopener noreferrer" className="kp-head font-semibold text-[#111]">
          @poleznokopilka
        </a>
      </div>
      <div className="kp-stripe" aria-hidden />
    </footer>
  );
}
