"use client";

import { useEffect, useState } from "react";
import { Footer, Header } from "@/components/site/chrome";
import {
  AboutView,
  CatalogView,
  ChecklistDetailView,
  HomeView,
  Orchidea12View,
} from "@/components/site/views";
import { findBySlug, getChecklist, ORCHIDEA_12 } from "@/lib/site-data";

type Route =
  | { page: "home" }
  | { page: "catalog" }
  | { page: "checklist"; slug: string }
  | { page: "about" };

function parseHash(): Route {
  const h = (typeof window !== "undefined" ? window.location.hash : "") || "#/";
  const parts = h.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { page: "home" };
  if (parts[0] === "chek-listy" && parts.length === 1) return { page: "catalog" };
  if (parts[0] === "chek-listy" && parts.length >= 2) return { page: "checklist", slug: parts[1] };
  if (parts[0] === "o-kanale") return { page: "about" };
  return { page: "home" };
}

function routeToActive(r: Route): string {
  switch (r.page) {
    case "home":
      return "#/";
    case "catalog":
    case "checklist":
      return "#/chek-listy";
    case "about":
      return "#/o-kanale";
  }
}

export default function Page() {
  const [route, setRoute] = useState<Route>({ page: "home" });

  useEffect(() => {
    const sync = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  let view: React.ReactNode;
  let title = "Чек-листы «Копилки полезностей» — сад, огород и подоконник";
  let desc = "Печатайте и вешайте рядом с окном: 7 готовых маршрутов по саду, огороду и подоконнику.";

  if (route.page === "home") {
    view = <HomeView />;
  } else if (route.page === "catalog") {
    view = <CatalogView />;
    title = "Все чек-листы — Копилка полезностей";
  } else if (route.page === "about") {
    view = <AboutView />;
    title = "О канале «Копилка полезностей»";
  } else {
    const slug = route.slug;
    const md = getChecklist(slug);
    if (md) {
      view = <ChecklistDetailView c={md} />;
      title = `${md.title} — чек-лист`;
      desc = md.intro.slice(0, 180);
    } else if (slug === ORCHIDEA_12.slug || findBySlug(slug)) {
      view = <Orchidea12View />;
      title = `${ORCHIDEA_12.title} — таблица самодиагностики`;
      desc = ORCHIDEA_12.intro.slice(0, 180);
    } else {
      view = <CatalogView />;
      title = "Все чек-листы — Копилка полезностей";
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header active={routeToActive(route)} />
      <main className="flex-1">
        {view}
      </main>
      <Footer />
      {/* мета-информация для строки браузера */}
      <title>{title}</title>
      <meta name="description" content={desc} />
    </div>
  );
}
