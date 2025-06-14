import type { Metadata } from "next";
import "./globals.css";
import { NotesProvider } from "@/context/NotesContext";
import { PasswordProvider } from "@/context/PasswordContext";
import { SettingsProvider } from "@/context/SettingsContext";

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
      <SettingsProvider>
        <PasswordProvider>
          <NotesProvider>
            <body className="text-[var(--text-color)] bg-[var(--bg-color)] ">
              {children}
            </body>
          </NotesProvider>
        </PasswordProvider>
      </SettingsProvider>
    </html>
  );
}
