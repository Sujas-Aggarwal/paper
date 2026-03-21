"use client";
import { useNotes } from "@/context/NotesContext";
import React, { useState, useRef, useEffect } from "react";
import githubLogo from "@/assets/github.svg";
import { useSettings } from "@/context/SettingsContext";
import Link from "next/link";

function RightMenu({ reportOpenState }: { reportOpenState?: (isOpen: boolean) => void }) {
  const { pageText } = useNotes();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reportOpenState) {
      reportOpenState(menuOpen);
    }
  }, [menuOpen, reportOpenState]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleEscapeKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      setMenuOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscapeKey);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const wordCount = pageText
    ? pageText.split(/\s+/).filter((word) => word.length > 0).length
    : 0;
  const charCount = pageText ? pageText.length : 0;

  return (
    <div
      className="print:hidden select-none flex gap-0 md:gap-2 text-[var(--text-color-secondary)] text-xs md:text-sm justify-center items-center"
      ref={menuRef}
    >
      <WordCount wordCount={wordCount} charCount={charCount} />
      <CopyButton pageText={pageText} />
      <a
        className="button p-2"
        href="https://github.com/Sujas-Aggarwal"
        target="_blank"
      >
        <img
          src={githubLogo.src}
          width={githubLogo.width}
          height={githubLogo.height}
          alt="Github"
          className="!w-[22px] !h-[22px] invert-25 dark:invert-75 transition-all duration-300 cursor-pointer"
        />
      </a>
      <div
        onClick={() => setMenuOpen(!menuOpen)}
        className="relative button p-2 px-3"
      >
        <svg
          width="16"
          height="4"
          viewBox="0 0 16 4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[20px]"
        >
          <path
            d="M2 0C0.9 0 0 0.9 0 2C0 3.1 0.9 4 2 4C3.1 4 4 3.1 4 2C4 0.9 3.1 0 2 0ZM14 0C12.9 0 12 0.9 12 2C12 3.1 12.9 4 14 4C15.1 4 16 3.1 16 2C16 0.9 15.1 0 14 0ZM8 0C6.9 0 6 0.9 6 2C6 3.1 6.9 4 8 4C9.1 4 10 3.1 10 2C10 0.9 9.1 0 8 0Z"
            fill="currentColor"
          ></path>
        </svg>
        {menuOpen && <HoverMenu />}
      </div>
    </div>
  );
}

interface WordCountProps {
  wordCount: number;
  charCount: number;
}

function WordCount({ wordCount, charCount }: WordCountProps) {
  const [countDisplay, setCountDisplay] = useState(false);
  return (
    <div
      className="button p-2 px-4 w-[10ch] md:w-auto"
      onClick={() => setCountDisplay(!countDisplay)}
    >
      {countDisplay ? wordCount + " words" : charCount + " characters"}
    </div>
  );
}

function CopyButton({ pageText }: { pageText: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(pageText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return (
    <div
      onClick={handleCopy}
      className="cursor-pointer button p-2 transition-colors"
    >
      {copied ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-check-check h-[20px]"
        >
          <path d="M18 6 7 17l-5-5"></path>
          <path d="m22 10-7.5 7.5L13 16"></path>
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-copy h-[20px]"
        >
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
        </svg>
      )}
    </div>
  );
}

function HoverMenu() {
  const {
    isFullscreen,
    spellCheck,
    theme,
    toggleFullscreen,
    toggleSpellCheck,
    toggleTheme,
  } = useSettings();
  const { logout } = useNotes();
  const options = [
    {
      label: `${theme[0].toUpperCase() + theme.slice(1)} Theme`,
      shortcut: "Ctrl + B",
      action: toggleTheme,
    },
    {
      label: `${isFullscreen ? "Exit" : ""} Full Screen`,
      shortcut: "Ctrl + F",
      action: toggleFullscreen,
    },
    {
      label: `${spellCheck ? "Disable" : "Enable"} Spellcheck`,
      shortcut: "Ctrl + S",
      action: toggleSpellCheck,
    },
    {
      label: `Logout`,
      shortcut: "Ctrl + L",
      action: logout,
    },
  ];
  return (
    <div className="absolute text-[14px] top-10 bg-[var(--bg-color)] right-2 md:right-[-5px] overflow-hidden transition-all duration-300 text-[var(--text-color)] w-[260px] rounded-lg border border-[var(--border)] z-50">
      <Link
        href={"/info"}
        className="flex gap-1 items-center px-4 w-full py-3 border-b border-[var(--border)] cursor-pointer rounded-lg rounded-b-none hover:bg-[var(--bg-color-secondary)]"
      >
        What is Paper?
      </Link>
      <ul className="list-none m-0 px-2 py-2 flex flex-col gap-[2px]">
        {options.map((option, index) => (
          <li
            key={index}
            onClick={option.action}
            className="button flex justify-between items-center px-3 py-[6px]"
          >
            <p>{option.label}</p>
            <p className="text-[var(--text-color-secondary)] text-[12px]">
              {option.shortcut}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RightMenu;
