import { AppWrapper } from "@/components/app-wrapper";
import { ThemeProvider } from "@/components/theme-provider";
import { AnimatedDock } from "@/components/ui/animated-dock";
import { SplashScreen } from "@/components/ui/splash-screen";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Flower, Github, Twitter, Youtube } from "lucide-react";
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
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased max-w-2xl mx-auto py-12 sm:py-24 px-6",
          fontSans.variable,
          fontCaveat.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <AppWrapper splashDuration={1100}>
            <TooltipProvider delayDuration={0}>
              {/* Dock now has access to splash context */}
              <AnimatedDock
                items={[
                  {
                    link: "https://github.com/preetsuthar17",
                    target: "_blank",
                    Icon: <Github size={22} />,
                  },
                  {
                    link: "https://x.com/preetsuthar17",
                    target: "_blank",
                    Icon: <Twitter size={22} />,
                  },
                  {
                    link: "https://www.youtube.com/@preetsuthar17",
                    target: "_blank",
                    Icon: <Youtube size={22} />,
                  },
                  {
                    link: "https://github.com/preetsuthar17/hextaui",
                    target: "_blank",
                    Icon: <Flower size={22} />,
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
