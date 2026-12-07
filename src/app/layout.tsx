import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("h-full px-10", "font-sans", geist.variable)}>
      <body className="min-h-screen">

        <ThemeProvider>{children}</ThemeProvider>
        <Footer/>
      </body>
    </html>
  );
}
