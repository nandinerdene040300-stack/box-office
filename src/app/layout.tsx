import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Geist } from "next/font/google";
import { cn } from "@/src/lib/utils";
import { Metadata } from "next";
import { Footer } from "../components/layout/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Box Office - Make it a movie night",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "font-sans", geist.variable)}
    >
      <body className="min-h-screen">
        <ThemeProvider>{children}</ThemeProvider>
        <Footer />
      </body>
    </html>
  );
}
