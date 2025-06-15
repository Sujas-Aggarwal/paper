"use client";
import { useNotes } from "@/context/NotesContext";
import React, { useCallback, useEffect, useRef, useState } from "react";

function LeftMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const { notes, currentPageId } = useNotes();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscapeKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    function handleResize() {
      setIsMenuOpen(false);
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

  return (
    <div className="print:hidden select-none relative" ref={menuRef}>
      <div
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="relative button p-2 pl-4 pr-6 flex justify-center items-center gap-3 text-[var(--text-color-secondary)] text-[14px]"
      >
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
          className="h-5 w-5"
        >
          <path d="M2 7v10"></path>
          <path d="M6 5v14"></path>
          <rect width="12" height="18" x="10" y="3" rx="2"></rect>
        </svg>
        <p className="text-sm md:text-md line-clamp-2 md:w-auto w-[8ch] text-ellipsis">
          {notes.find((note) => note.id === currentPageId)?.title}
        </p>
      </div>
      {isMenuOpen && <HoverMenu closeMenu={closeMenu} />}
    </div>
  );
}

function HoverMenu({ closeMenu }: { closeMenu: () => void }) {
  const { notes, createNewPage, setCurrentPageId } = useNotes();
  const [activeSettingsId, setActiveSettingsId] = useState<string | null>(null);

  return (
    <div className="absolute text-[14px] top-12 md:top-10 bg-[var(--bg-color)] left-3 md:left-0 transition-all duration-300 text-[var(--text-color)] w-[225px] rounded-lg border border-[var(--border)] z-50">
      <p
        onClick={() => {
          createNewPage();
        }}
        className="flex gap-1 justify-between items-center px-3 w-full py-2 border-b border-[var(--border)] cursor-pointer rounded-lg rounded-b-none hover:bg-[var(--bg-color-secondary)]"
      >
        New Page
        <span className="text-[var(--text-color-secondary)] text-[12px]">
          Ctrl + K
        </span>
      </p>
      <ul className="list-none m-0 px-1 py-1 flex flex-col gap-[2px]">
        {notes.map((option, index) => (
          <MenuTile
            key={option.id}
            option={option}
            index={index}
            setCurrentPageId={setCurrentPageId}
            closeMenu={closeMenu}
            activeSettingsId={activeSettingsId}
            setActiveSettingsId={setActiveSettingsId}
          />
        ))}
      </ul>
    </div>
  );
}

function MenuTile({
  option,
  index,
  setCurrentPageId,
  closeMenu,
  activeSettingsId,
  setActiveSettingsId,
}: {
  option: { id: string; title: string };
  index: number;
  setCurrentPageId: (x: string) => void;
  closeMenu: () => void;
  activeSettingsId: string | null;
  setActiveSettingsId: (id: string | null) => void;
}) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [title, setTitle] = useState(option.title);
  const { updateTitle } = useNotes();

  const isSettingsOpen = activeSettingsId === option.id;

  const changeTitle = () => {
    if (!title) return;
    updateTitle(option.id, title);
    setIsRenaming(false);
  };

  useEffect(() => {
    if (!isRenaming || !title) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        changeTitle();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRenaming, title]);

  return (
    <li
      key={index}
      onClick={() => {
        if (isRenaming) return;
        setCurrentPageId(option.id);
        closeMenu();
      }}
      className="button flex justify-between items-center px-2 gap-1 py-[4px]"
    >
      {isRenaming ? (
        <input
          autoFocus
          className="w-full rounded-md px-2 focus:border-[2px] focus:border-[var(--border)] focus:outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      ) : (
        <p className="line-clamp-1 px-1 overflow-ellipsis">{title}</p>
      )}

      {isRenaming ? (
        <div onClick={changeTitle}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[24px] w-[24px] hover:invert-0 invert-50 dark:hover:bg-black/10 hover:bg-black/3 rounded-md p-[4px]"
          >
            <path d="M20 6 9 17l-5-5"></path>
          </svg>
        </div>
      ) : (
        <div
          className="relative"
          onClick={(e) => {
            e.stopPropagation();
            setActiveSettingsId(isSettingsOpen ? null : option.id);
          }}
        >
          <svg
            width="16"
            height="4"
            viewBox="0 0 16 4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[24px] w-[24px] hover:invert-0 invert-50 dark:hover:bg-black/10 hover:bg-black/3 rounded-md p-[6px]"
          >
            <path
              d="M2 0C0.9 0 0 0.9 0 2C0 3.1 0.9 4 2 4C3.1 4 4 3.1 4 2C4 0.9 3.1 0 2 0ZM14 0C12.9 0 12 0.9 12 2C12 3.1 12.9 4 14 4C15.1 4 16 3.1 16 2C16 0.9 15.1 0 14 0ZM8 0C6.9 0 6 0.9 6 2C6 3.1 6.9 4 8 4C9.1 4 10 3.1 10 2C10 0.9 9.1 0 8 0Z"
              fill="currentColor"
            ></path>
          </svg>
          {isSettingsOpen && (
            <SettingsHover
              startRenaming={() => setIsRenaming(true)}
              id={option.id}
              closeSettings={() => setActiveSettingsId(null)}
            />
          )}
        </div>
      )}
    </li>
  );
}

function SettingsHover({
  closeSettings,
  id,
  startRenaming,
}: {
  closeSettings: () => void;
  id: string;
  startRenaming: () => void;
}) {
  const { deletePage, downloadPage } = useNotes();
  const settings = [
    {
      title: "Rename",
      action: startRenaming,
    },
    {
      title: "Download",
      action: () => {
        downloadPage(id);
      },
    },
    {
      title: "Delete",
      action: () => {
        deletePage(id);
      },
    },
  ];
  return (
    <div
      onClick={closeSettings}
      className="absolute text-[14px] top-5 bg-[var(--bg-color)] left-0 transition-all duration-300 text-[var(--text-color)] w-[160px] rounded-lg border border-[var(--border)] z-50"
    >
      <ul className="list-none m-0 flex flex-col gap-[2px] p-[4px]">
        {settings.map((item, index) => (
          <li
            key={index}
            onClick={() => {
              item.action();
              closeSettings();
            }}
            style={{ color: item.title === "Delete" ? "red" : "" }}
            className="button flex justify-between items-center px-3 py-[4px]"
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LeftMenu;
