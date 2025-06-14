import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotesProvider } from "@/context/NotesContext";
import { PasswordProvider } from "@/context/PasswordContext";

export const metadata: Metadata = {
  title: "Blank Page",
  description: "A Simple Blank Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ThemeProvider>
        <PasswordProvider>
          <NotesProvider>
            <body className="dark:bg-slate-800 dark:text-white ">
              {children}
            </body>
          </NotesProvider>
        </PasswordProvider>
      </ThemeProvider>
    </html>
  );
}
