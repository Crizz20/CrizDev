import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import "../globals.css";
import Navbar from "../../components/navbar";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: any;
}): Promise<Metadata> {
  const { locale } = (await params) as { locale: string };
  const isEn = locale === "en";

  return {
    title: isEn
      ? "Christian David Espinel — Software Developer | Cloud & Automation"
      : "Christian David Espinel — Desarrollador de Software | Cloud & Automatización",
    description: isEn
      ? "Software developer specializing in modern web applications, scalable APIs, and production-ready cloud infrastructure."
      : "Desarrollador de software especializado en aplicaciones web modernas, APIs escalables e infraestructura cloud lista para producción.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: any;
}) {
  const { locale } = (await params) as { locale: string };

  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch (err) {
    messages = (await import(`../../messages/es.json`)).default;
  }

  return (
    <html lang={locale}>
      <body
        className={`${jakartaSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
