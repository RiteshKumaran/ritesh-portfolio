import { AppWrapper } from "@/components/app-wrapper";
import GlobalBackground from "@/components/GlobalBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { SplashScreen } from "@/components/ui/splash-screen";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import type { Metadata } from "next";
import { Caveat, Inter as FontSans } from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontCaveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/hero/profile-pic.png" />
        <link rel="preload" as="image" href="/hero/scope.svg" />
        <link rel="preload" as="image" href="/hero/machine.svg" />
        <link rel="preload" as="image" href="/hero/racquet.svg" />
        <link rel="preload" as="image" href="/hero/perfume.svg" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased  mx-auto pb-12 sm:pb-24 px-6",
          fontSans.variable,
          fontCaveat.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <GlobalBackground />
          <AppWrapper splashDuration={1100}>
            <TooltipProvider delayDuration={0}>
              <AnimatedDock
                items={[
                  {
                    link: "https://github.com/RiteshKumaran",
                    target: "_blank",
                    Icon: <Github size={22} />,
                  },
                  {
                    link: "https://www.linkedin.com/in/riteshkumaran",
                    target: "_blank",
                    Icon: <Linkedin size={22} />,
                  },
                  {
                    link: "https://www.instagram.com/_ritzzzz._/",
                    target: "_blank",
                    Icon: <Instagram size={22} />,
                  },
                  {
                    link: "https://x.com/i_riteshkumaran",
                    target: "_blank",
                    Icon: <Twitter size={22} />,
                  },
                ]}
              />
              <SplashScreen>{children}</SplashScreen>
            </TooltipProvider>
          </AppWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
