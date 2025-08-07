
import "@/components/ui/styles/globals.css";
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { getLocale } from "next-intl/server";
import { Providers } from "@/providers";
import { notFound } from "next/navigation";
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';

const montserrat = Montserrat({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Test task for coratana.dev",
    template: "%s | Next.js App",
  },
  description: "Test task for trainee fullstack developer.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  let messages
  try {
    messages = (await import(`../../messages/${locale}.json`)).default
  } catch (error) {
    notFound()
  }
  return (
    <html lang={locale} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={`${montserrat.className} antialiased`}>
        <Providers locale={locale} messages={messages}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
