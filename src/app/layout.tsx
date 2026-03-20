import type { Metadata } from "next";
import "./globals.css";
import { NotesProvider } from "@/context/NotesContext";
import { PasswordProvider } from "@/context/PasswordContext";
import { SettingsProvider } from "@/context/SettingsContext";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

export const metadata: Metadata = {
  title: "Paper - Note Keeping App",
  description:
    "A Free Privacy First Note keeping app which stores all data locally with encryption.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-title" content="Paper" />
      </head>
      <SettingsProvider>
        <PasswordProvider>
          <NotesProvider>
            <body className="text-[var(--text-color)] bg-[var(--bg-color)] ">
              {children}
              <ServiceWorkerRegister />
            </body>
          </NotesProvider>
        </PasswordProvider>
      </SettingsProvider>
    </html>
  );
}
