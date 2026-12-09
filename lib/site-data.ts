import raw from "@/data/checklists.json";

export type Block =
  | { t: "h3"; x: string }
  | { t: "check"; x: string }
  | { t: "ol"; items: string[] }
  | { t: "p"; x: string };

export type Section = { h: string; blocks: Block[] };

export type Checklist = {
  slug: string;
  num: number;
  tag: string;
  image: string;
  subtitle: string;
  title: string;
  intro: string;
  sections: Section[];
  items: number;
  pdf: string;
};

export const CHECKLISTS = raw as Checklist[];

/* ---------- «12 сигналов вашей орхидеи» (страница-мемори) ---------- */

export const ORCHIDEA_12 = {
  slug: "12-signalov-orhidei",
  num: 7,
  tag: "Таблица самодиагностики",
  image: "orchidea-cvetushaya.jpg",
  title: "12 сигналов вашей орхидеи",
  subtitle: "Сигнал → причина → что делать сегодня",
  intro:
    "Жёлтый лист, серые корни, отвалившийся бутон — это фразы вашей орхидеи. В этой таблице — 12 самых частых сигналов, и на каждый: что это значит и что сделать сегодня вечером. Без пересадок наугад, без новых покупок, без умных слов.",
  chips: ["▦ 12 сигналов", "✿ Язык корней", "◔ Памятка за 1 минуту"],
  signals: [
    "Бутоны засыхают и осыпаются, не раскрывшись",
    "Листья вялые, сморщенные, „как тряпочка“, хотя поливали",
    "Один нижний лист желтеет медленно, за два-три месяца",
    "Желтеют сразу несколько листьев, быстро, у основания мягкие",
    "Корни серебристо-серые, горшок лёгкий",
    "Корни всегда ярко-зелёные, горшок тяжёлый неделями",
    "Корни вылезли из горшка вверх или свисают наружу",
    "Субстрат раскрошился в труху, вода стоит как в болоте",
    "Белые ватные комочки в пазухах листьев",
    "Липкие капли на листьях",
    "Ствол зелёный, листья есть, но третий год ни одной стрелки",
    "Чёрное мокнущее пятно у основания листа, „сердечка“ чернеет",
  ],
  memoTitle: "Орхидея за одну минуту",
  memo: [
    "Вялые листья? — сначала корни, потом лейка",
    "Корни серые и горшок лёгкий? — поливать погружением 15 минут, слить всё",
    "Корни всегда зелёные? — поливать реже, проверить сток",
    "Бутоны сохнут? — батарея, сквозняк, перестановка, фрукты рядом",
    "Один нижний лист желтеет медленно? — норма, ничего не делать",
    "Третий год молчит? — свет + ночная прохлада в январе",
  ],
  pdf: "Презентация_12-сигналов-орхидеи.pdf",
};

export const ALL_ITEMS: (Checklist | typeof ORCHIDEA_12)[] = [
  ...CHECKLISTS,
  ORCHIDEA_12,
].sort((a, b) => a.num - b.num);

export function getChecklist(slug: string): Checklist | undefined {
  return CHECKLISTS.find((c) => c.slug === slug);
}

export function findBySlug(slug: string): Checklist | typeof ORCHIDEA_12 | undefined {
  return ALL_ITEMS.find((c) => c.slug === slug);
}

export const FILE_URL = (file: string) =>
  `/files/${encodeURIComponent(file)}`;
export const IMG_URL = (name: string) => `/img/${name}`;
