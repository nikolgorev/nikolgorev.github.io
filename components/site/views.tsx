"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import {
  ALL_ITEMS,
  CHECKLISTS,
  FILE_URL,
  IMG_URL,
  ORCHIDEA_12,
  type Block,
  type Checklist,
} from "@/lib/site-data";
import { DZEN, Icon, MarkCircle, bold } from "./chrome";

/* ---------- карточка чек-листа ---------- */

export function ChecklistCard({ c, wide = false }: { c: (typeof ALL_ITEMS)[number]; wide?: boolean }) {
  const items = "sections" in c ? c.items : c.signals.length;
  return (
    <a
      href={`#/chek-listy/${c.slug}`}
      className={`kp-card group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#0C6B2C] ${
        wide ? "sm:flex-row sm:items-stretch" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#EDEAE1] ${
          wide ? "aspect-[4/3] sm:aspect-auto sm:w-[46%] sm:min-h-[300px]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={IMG_URL(c.image)}
          alt={c.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className={`kp-tag absolute left-3 top-3 ${c.num % 2 ? "kp-tag-green" : "kp-tag-yellow"}`}>
          {c.tag}
        </span>
      </div>
      <div className={`flex flex-1 flex-col gap-2 ${wide ? "p-5 sm:justify-center sm:p-6" : "p-5"}`}>
        <h3 className={`kp-head leading-snug text-[#111] ${wide ? "text-[19px] font-semibold sm:text-[20px]" : "text-[17px] font-semibold"}`}>
          {c.title}
        </h3>
        {wide && <p className="text-[15px] leading-snug text-[#5B6356]">{c.subtitle}</p>}
        <p className="text-[14px] text-[#5B6356]">{items} пунктов · PDF для печати</p>
        <span className={`kp-btn kp-btn-green kp-btn-sm ${wide ? "mt-4 self-start" : "mt-auto w-full"}`}>
          Открыть <Icon name="arrow" size={16} />
        </span>
      </div>
    </a>
  );
}

/** сетка всех памяток: первая карточка широкая, остальные заполняют ряды */
export function ChecklistGrid() {
  const [first, ...rest] = ALL_ITEMS;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="lg:col-span-2">
        <ChecklistCard c={first} wide />
      </div>
      {rest.map((c) => (
        <ChecklistCard key={c.slug} c={c} />
      ))}
    </div>
  );
}

/* ---------- главная ---------- */

export function HomeView() {
  const totalItems = CHECKLISTS.reduce((s, c) => s + c.items, 0) + ORCHIDEA_12.signals.length;
  const perks: [string, string, string][] = [
    ["doc", `${ALL_ITEMS.length} памяток`, "6 чек-листов и таблица по орхидее"],
    ["clock", "5 минут в неделю", "короткая проверка по субботам"],
    ["printer", "Печать за 1 клик", "PDF на лист А4"],
  ];
  const strip: [string, string, string][] = [
    ["download", "PDF в один клик", "скачивается и печатается"],
    ["save", "Галочки сохраняются", "прямо в вашем браузере"],
    ["printer", "Лист А4", "вешайте рядом с окном"],
    ["spark", "Без сложных терминов", "только что сделать и когда"],
  ];
  const stats: [string, string, string][] = [
    ["doc", `${ALL_ITEMS.length}`, "памяток"],
    ["check", `${totalItems}`, "пунктов"],
    ["clock", "5", "минут в неделю"],
    ["printer", "1", "клик до PDF"],
  ];
  const steps: [string, string][] = [
    ["Откройте чек-лист", "Отметьте пункты прямо на странице: галочки сохраняются в браузере до следующего раза."],
    ["Раз в неделю — короткая проверка", "Проходите список по субботам: отмеченное уже работает, неотмеченное — план на неделю."],
    ["Скачайте и повесьте", "Скачайте PDF, распечатайте и повесьте рядом с окном: памятка всегда перед глазами."],
  ];
  return (
    <div>
      {/* первый экран */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-8 pt-8 sm:px-6 md:grid-cols-2 md:pt-12">
        <div>
          <span className="kp-chip">
            <MarkCircle size={18} /> Памятки канала «Копилка полезностей»
          </span>
          <h1 className="kp-display mt-5 text-[40px] leading-[1.08] text-[#111] sm:text-[54px]">
            Чек-листы для окна, сада и огорода<span className="text-[#0C6B2C]">.</span>
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-[#5B6356]">
            Отмеченное — уже сделано, неотмеченное — план на неделю. Печатайте и вешайте рядом с окном.
          </p>
          <ul className="mt-7 grid gap-5">
            {perks.map(([icon, t, d]) => (
              <li key={t} className="flex items-center gap-3">
                <span className="kp-icon"><Icon name={icon} /></span>
                <span className="text-[13px] leading-snug">
                  <span className="kp-head block font-semibold text-[#111]">{t}</span>
                  <span className="text-[#5B6356]">{d}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#/chek-listy" className="kp-btn kp-btn-green">
              Смотреть чек-листы <Icon name="arrow" size={17} />
            </a>
            <a href="#/o-kanale" className="kp-btn kp-btn-white">О канале</a>
          </div>
        </div>
        <div className="relative hidden md:block">
          <img
            src={IMG_URL("podokonnik-spalnya.jpg")}
            alt="Подоконник с комнатными растениями"
            className="kp-photo"
            style={{ aspectRatio: "1 / 0.96" }}
          />
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl border border-[#E6E0D3] bg-white px-4 py-3">
            <span className="kp-icon kp-icon-yellow" style={{ width: 40, height: 40, minWidth: 40 }}>
              <Icon name="check" size={20} />
            </span>
            <span className="text-[13px] leading-snug">
              <span className="kp-head block font-semibold text-[#111]">Печатай · Вешай · Отмечай</span>
              <span className="text-[#5B6356]">памятка всегда перед глазами</span>
            </span>
          </div>
        </div>
      </section>

      {/* полоса преимуществ */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="kp-card grid grid-cols-2 lg:grid-cols-4">
          {strip.map(([icon, t, d], i) => (
            <div
              key={t}
              className={`flex flex-col items-start gap-3 px-5 py-5 sm:flex-row sm:items-center ${
                i === 1 ? "border-l border-[#E6E0D3] " : ""
              }${i === 2 ? "border-t border-[#E6E0D3] lg:border-t-0 lg:border-l " : ""}${
                i === 3 ? "border-l border-t border-[#E6E0D3] lg:border-t-0 " : ""
              }`}
            >
              <span className="kp-icon" style={{ width: 44, height: 44, minWidth: 44 }}>
                <Icon name={icon} size={20} />
              </span>
              <span className="text-[14px] leading-snug">
                <span className="kp-head block font-semibold text-[#111]">{t}</span>
                <span className="text-[13px] text-[#5B6356]">{d}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* чек-листы */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="kp-display text-[30px] leading-tight text-[#111] sm:text-[34px]">Готовые чек-листы</h2>
          <a href="#/chek-listy" className="kp-link">
            Все памятки <Icon name="arrow" size={15} />
          </a>
        </div>
        <ChecklistGrid />
      </section>

      {/* цифры */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="kp-card-green grid gap-8 p-7 md:grid-cols-[1.05fr_1.2fr] md:items-center md:p-9">
          <div>
            <h2 className="kp-display text-[28px] leading-tight text-[#111] sm:text-[32px]">
              Пять минут в неделю — и окно в порядке
            </h2>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#3D4739]">
              Вместо тревоги — короткая проверка: отмеченное уже работает, неотмеченное — план на неделю.
            </p>
            <a href="#/chek-listy" className="kp-btn kp-btn-dark mt-6">
              Выбрать чек-лист <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
            {stats.map(([icon, n, t]) => (
              <div key={t} className="flex flex-col items-center gap-2 text-center">
                <span className="kp-icon kp-icon-green"><Icon name={icon} size={22} /></span>
                <span className="kp-display mt-1 text-[46px] font-bold leading-none text-[#111]">{n}</span>
                <span className="text-[13px] leading-snug text-[#3D4739]">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* как это работает */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="kp-display text-[30px] leading-tight text-[#111] sm:text-[34px]">Как это работает</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="kp-card p-6">
              <span className="kp-num">{i + 1}</span>
              <h3 className="kp-head mt-4 text-[17px] font-semibold text-[#111]">{t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5B6356]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* канал в Дзене */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-col gap-6 rounded-[24px] bg-[#111] p-7 text-white sm:flex-row sm:items-center sm:gap-7 md:p-9">
          <span className="kp-icon kp-icon-green self-start sm:self-center" style={{ width: 64, height: 64, minWidth: 64 }}>
            <Icon name="leaf" size={30} />
          </span>
          <div className="flex-1">
            <h2 className="kp-display text-[24px] leading-tight sm:text-[30px]">
              Новые заметки — каждый день в Дзене
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/70">
              Практичные заметки о саде, огороде и подоконнике — без сложных терминов и без воды.
            </p>
          </div>
          <a href={DZEN} target="_blank" rel="noopener noreferrer" className="kp-btn kp-btn-green self-start sm:self-center">
            Подписаться <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}

/* ---------- каталог ---------- */

export function CatalogView() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <span className="kp-chip"><MarkCircle size={18} /> Все памятки в одном месте</span>
      <h1 className="kp-display mt-4 text-[36px] leading-tight text-[#111] sm:text-[44px]">
        Чек-листы «Копилки полезностей»
      </h1>
      <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#5B6356]">
        Семь печатных памяток: съедобное окно, зимнее цветение, спальня, экзоты и уход за орхидеей.
        Открывайте, отмечайте сделанное, скачивайте PDF.
      </p>
      <div className="mt-8">
        <ChecklistGrid />
      </div>
    </section>
  );
}

/* ---------- о канале ---------- */

export function AboutView() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <span className="kp-chip"><MarkCircle size={18} /> Копилка полезностей · Дзен</span>
      <h1 className="kp-display mt-4 text-[36px] leading-tight text-[#111] sm:text-[44px]">О канале</h1>
      <div className="mt-7 grid gap-6 md:grid-cols-[1.25fr_0.75fr]">
        <div className="kp-card flex flex-col p-7 sm:p-8">
          <p className="text-[16.5px] leading-relaxed">
            «Копилка полезностей» — канал о доме, где всё растёт: о даче в шесть соток, об огороде,
            о подоконнике с комнатными растениями и о простых домашних хитростях — от рецептов до
            косметики своими руками. Каждая статья отвечает на один вопрос по шагам: что сделать,
            зачем и когда. Без сложных терминов и без воды.
          </p>
          <p className="mt-4 text-[16.5px] leading-relaxed">
            Новые публикации выходят каждый день. Из статей родились чек-листы — короткие печатные
            памятки, которые удобно повесить рядом с окном и отмечать раз в неделю. Здесь собраны все
            чек-листы канала: открывайте нужный, отмечайте сделанное, скачивайте PDF.
          </p>
          <div className="flex-1" />
          <a href="#/chek-listy" className="kp-btn kp-btn-green mt-7 self-start">
            Перейти к чек-листам <Icon name="arrow" size={16} />
          </a>
        </div>
        <div className="flex flex-col gap-5">
          <div className="kp-card p-6">
            <h2 className="kp-head text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#111]">Темы канала</h2>
            <ul className="mt-4 space-y-3">
              {["Дача и огород — от грядки до урожая", "Подоконник и комнатные растения", "Рецепты и заготовки", "Косметика своими руками"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] leading-snug">
                  <MarkCircle size={22} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="kp-card-green p-6">
            <h2 className="kp-display text-[22px] leading-tight text-[#111]">Каждый день в 11:30</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#3D4739]">
              Новая статья — каждый день. Подпишитесь на канал «Копилка полезностей» в Дзене, чтобы
              ничего не пропустить.
            </p>
            <a href={DZEN} target="_blank" rel="noopener noreferrer" className="kp-btn kp-btn-dark kp-btn-sm mt-4">
              Открыть канал <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- интерактивный чек-лист ---------- */

function useChecked(slug: string, total: number) {
  const key = `kp-check-${slug}`;
  const subscribe = useCallback((cb: () => void) => {
    window.addEventListener("kp-check-change", cb);
    return () => window.removeEventListener("kp-check-change", cb);
  }, []);
  const getSnapshot = useCallback(() => localStorage.getItem(key) ?? "[]", [key]);
  const getServerSnapshot = useCallback(() => "[]", []);
  const rawState = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const checked = useMemo(() => {
    try {
      const arr = JSON.parse(rawState) as number[];
      return new Set(arr.filter((n) => n >= 0 && n < total));
    } catch {
      return new Set<number>();
    }
  }, [rawState, total]);
  const toggle = useCallback(
    (i: number) => {
      let cur: number[] = [];
      try {
        cur = JSON.parse(localStorage.getItem(key) || "[]") as number[];
      } catch {
        cur = [];
      }
      const s = new Set(cur.filter((n) => n >= 0 && n < total));
      if (s.has(i)) s.delete(i);
      else s.add(i);
      try {
        localStorage.setItem(key, JSON.stringify([...s]));
      } catch {
        /* приватный режим — просто не сохраняем */
      }
      window.dispatchEvent(new Event("kp-check-change"));
    },
    [key, total]
  );
  return { checked, toggle };
}

function flattenChecks(c: Checklist): string[] {
  const out: string[] = [];
  for (const sec of c.sections) {
    for (const b of sec.blocks) if (b.t === "check") out.push(b.x);
  }
  return out;
}

function SectionBlocks({ blocks, baseIdx, checked, toggle }: {
  blocks: Block[];
  baseIdx: number;
  checked: Set<number>;
  toggle: (i: number) => void;
}) {
  let idx = baseIdx;
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "h3") {
          return (
            <h4 key={i} className="kp-head mt-5 mb-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#111]">
              {b.x}
            </h4>
          );
        }
        if (b.t === "check") {
          const id = idx++;
          const on = checked.has(id);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={on}
              className="mb-2 flex w-full items-start gap-3 rounded-2xl border border-[#E6E0D3] bg-white px-4 py-3 text-left transition-colors hover:border-[#5FD876] hover:bg-[#F7F4EC]"
            >
              <span className="kp-check-btn mt-0.5" data-checked={on} aria-hidden>{on ? "✓" : ""}</span>
              <span className={`text-[15px] leading-snug ${on ? "text-[#8A9186]" : ""}`}>{bold(b.x)}</span>
            </button>
          );
        }
        if (b.t === "ol") {
          return (
            <ol key={i} className="my-2 space-y-2">
              {b.items.map((it, j) => (
                <li key={j} className="flex items-start gap-3">
                  <span className="kp-num kp-num-sm">{j + 1}</span>
                  <span className="pt-0.5 text-[15px] leading-snug">{bold(it)}</span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={i} className="my-3 rounded-2xl border border-[#BEEBC9] bg-[#E4F7E7] px-4 py-3 text-[14.5px] leading-relaxed">
            {bold(b.x)}
          </p>
        );
      })}
    </>
  );
}

function Pager({ prev, next }: { prev: (typeof ALL_ITEMS)[number]; next: (typeof ALL_ITEMS)[number] }) {
  return (
    <nav className="no-print mt-8 grid gap-4 sm:grid-cols-3" aria-label="Другие чек-листы">
      <a href={`#/chek-listy/${prev.slug}`} className="kp-card p-5 transition-transform hover:-translate-y-0.5">
        <p className="kp-head text-[12px] font-semibold uppercase tracking-wide text-[#5B6356]">← Предыдущий</p>
        <p className="mt-1 text-[14.5px] font-bold leading-snug">{prev.title}</p>
      </a>
      <a
        href="#/chek-listy"
        className="kp-btn kp-btn-dark self-center justify-self-center px-7 py-3 text-[13.5px]"
      >
        Все чек-листы
      </a>
      <a href={`#/chek-listy/${next.slug}`} className="kp-card p-5 text-right transition-transform hover:-translate-y-0.5">
        <p className="kp-head text-[12px] font-semibold uppercase tracking-wide text-[#5B6356]">Следующий →</p>
        <p className="mt-1 text-[14.5px] font-bold leading-snug">{next.title}</p>
      </a>
    </nav>
  );
}

export function ChecklistDetailView({ c }: { c: Checklist }) {
  const checks = useMemo(() => flattenChecks(c), [c]);
  const { checked, toggle } = useChecked(c.slug, checks.length);
  const done = checked.size;
  const pct = checks.length ? Math.round((done / checks.length) * 100) : 0;
  const pos = ALL_ITEMS.findIndex((x) => x.slug === c.slug);
  const prev = ALL_ITEMS[(pos - 1 + ALL_ITEMS.length) % ALL_ITEMS.length];
  const next = ALL_ITEMS[(pos + 1) % ALL_ITEMS.length];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <a href="#/chek-listy" className="no-print kp-link">
        ← Все чек-листы
      </a>

      <header className="mt-5 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div>
          <span className={`kp-tag ${c.num % 2 ? "kp-tag-green" : "kp-tag-yellow"}`}>{c.tag}</span>
          <h1 className="kp-display mt-4 text-[32px] leading-tight text-[#111] sm:text-[40px]">{c.title}</h1>
          <p className="kp-display mt-3 text-[19px] italic leading-snug text-[#0C6B2C]">{c.subtitle}</p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#5B6356]">{bold(c.intro)}</p>
        </div>
        <div className="mx-auto w-full max-w-[380px]">
          <img src={IMG_URL(c.image)} alt={c.title} className="kp-photo" style={{ aspectRatio: "1 / 0.92" }} />
        </div>
      </header>

      {/* прогресс и действия */}
      <div className="no-print kp-card mt-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p className="kp-head mb-2 text-[13.5px] font-semibold uppercase tracking-wide text-[#111]">
            Отмечено {done} из {checks.length} · {pct}%
          </p>
          <div className="kp-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={FILE_URL(c.pdf)} download className="kp-btn kp-btn-green kp-btn-sm">
            <Icon name="download" size={16} /> Скачать PDF
          </a>
          <button type="button" onClick={() => window.print()} className="kp-btn kp-btn-yellow kp-btn-sm">
            <Icon name="printer" size={16} /> Печать
          </button>
        </div>
      </div>

      {/* секции */}
      <div className="mt-6 space-y-5">
        {c.sections.map((sec, si) => {
          const before = c.sections.slice(0, si).reduce(
            (s, x) => s + x.blocks.filter((b) => b.t === "check").length, 0);
          return (
            <section key={si} className="kp-card p-6 sm:p-7">
              <h2 className="kp-display mb-3 text-[24px] leading-tight text-[#111]">{sec.h}</h2>
              <SectionBlocks blocks={sec.blocks} baseIdx={before} checked={checked} toggle={toggle} />
            </section>
          );
        })}
      </div>

      <Pager prev={prev} next={next} />
    </article>
  );
}

/* ---------- страница «12 сигналов орхидеи» ---------- */

export function Orchidea12View() {
  const pos = ALL_ITEMS.findIndex((x) => x.slug === ORCHIDEA_12.slug);
  const prev = ALL_ITEMS[(pos - 1 + ALL_ITEMS.length) % ALL_ITEMS.length];
  const next = ALL_ITEMS[(pos + 1) % ALL_ITEMS.length];
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <a href="#/chek-listy" className="no-print kp-link">
        ← Все чек-листы
      </a>
      <header className="mt-5 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div>
          <span className="kp-tag kp-tag-red">{ORCHIDEA_12.tag}</span>
          <h1 className="kp-display mt-4 text-[32px] leading-tight text-[#111] sm:text-[40px]">
            {ORCHIDEA_12.title}
          </h1>
          <p className="kp-display mt-3 text-[19px] italic leading-snug text-[#0C6B2C]">{ORCHIDEA_12.subtitle}</p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#5B6356]">{ORCHIDEA_12.intro}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {ORCHIDEA_12.chips.map((ch) => (
              <span key={ch} className="kp-chip">{ch}</span>
            ))}
          </div>
          <a href={FILE_URL(ORCHIDEA_12.pdf)} download className="kp-btn kp-btn-green mt-6">
            <Icon name="download" size={16} /> Скачать таблицу (PDF)
          </a>
        </div>
        <div className="mx-auto w-full max-w-[380px]">
          <img src={IMG_URL(ORCHIDEA_12.image)} alt="Цветущая орхидея" className="kp-photo" style={{ aspectRatio: "1 / 0.92" }} />
        </div>
      </header>

      <section className="kp-card mt-8 p-6 sm:p-7">
        <h2 className="kp-display mb-5 text-[24px] leading-tight text-[#111]">Все 12 сигналов: найдите свой</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ORCHIDEA_12.signals.map((s, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl border border-[#E6E0D3] bg-white px-4 py-3">
              <span className="kp-num kp-num-sm">{i + 1}</span>
              <span className="pt-0.5 text-[14px] leading-snug">{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="kp-card-green mt-6 p-6 sm:p-7">
        <h2 className="kp-display mb-4 text-[24px] leading-tight text-[#111]">
          Памятка: {ORCHIDEA_12.memoTitle}
        </h2>
        <ol className="grid gap-2.5 sm:grid-cols-2">
          {ORCHIDEA_12.memo.map((m, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3">
              <span className="kp-num kp-num-sm">{i + 1}</span>
              <span className="pt-0.5 text-[14px] leading-snug">{m}</span>
            </li>
          ))}
        </ol>
      </section>

      <Pager prev={prev} next={next} />
    </article>
  );
}
