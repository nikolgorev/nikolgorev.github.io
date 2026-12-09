import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Чек-листы «Копилки полезностей» — сад, огород и подоконник",
  description:
    "Печатные чек-листы канала «Копилка полезностей»: огурцы на подоконнике, зимнее цветение, огород на окне, растения для спальни, экзоты и уход за орхидеей. Отмеченное — уже сделано, неотмеченное — план на неделю.",
  keywords: ["чек-лист", "огород на подоконнике", "орхидея", "декабрист", "микрозелень", "дача", "копилка полезностей"],
  icons: { icon: "/img/logo-min.png" },
  openGraph: {
    title: "Чек-листы «Копилки полезностей»",
    description: "Печатайте и вешайте рядом с окном: 7 готовых маршрутов по саду, огороду и подоконнику.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
