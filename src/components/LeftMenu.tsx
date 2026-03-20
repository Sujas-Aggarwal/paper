"use client";
import { useNotes } from "@/context/NotesContext";
import React, { useCallback, useEffect, useRef, useState } from "react";

function LeftMenu({ reportOpenState }: { reportOpenState?: (isOpen: boolean) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { notes, currentPageId } = useNotes();
  const [renamingId, setRenamingId] = useState<string | null>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (reportOpenState) {
      reportOpenState(isMenuOpen || renamingId !== null);
    }
  }, [isMenuOpen, renamingId, reportOpenState]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleGlobalKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setRenamingId(null);
        document.getElementById("main-input-box")?.focus();
      }

      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === "KeyE") {
        e.preventDefault();
        setIsMenuOpen((prev) => !prev);
      }

      if (e.key === "F2") {
        e.preventDefault();
        setIsMenuOpen(true);
        setRenamingId(currentPageId);
      }
    }

    function handleResize() {
      setIsMenuOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleGlobalKeydown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleGlobalKeydown);
      window.removeEventListener("resize", handleResize);
    };
  }, [currentPageId]);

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
      {isMenuOpen && (
        <HoverMenu
          closeMenu={closeMenu}
          renamingId={renamingId}
          setRenamingId={setRenamingId}
        />
      )}
    </div>
  );
}

function HoverMenu({
  closeMenu,
  renamingId,
  setRenamingId,
}: {
  closeMenu: () => void;
  renamingId: string | null;
  setRenamingId: (id: string | null) => void;
}) {
  const { notes, createNewPage, setCurrentPageId, currentPageId, updateTitle, deletePage, downloadPage } = useNotes();
  const [activeSettingsId, setActiveSettingsId] = useState<string | null>(null);

  // activeIndex: 0 is "New Page", 1 to notes.length are the notes
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const idx = notes.findIndex((n) => n.id === currentPageId);
    return idx === -1 ? 0 : idx + 1;
  });
  // activeOptionIndex: 0=Rename, 1=Download, 2=Delete
  const [activeOptionIndex, setActiveOptionIndex] = useState<number>(0);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (renamingId) return; // let renaming input handle keys

      const maxMenuIndex = notes.length;

      // Settings options navigation
      if (activeSettingsId) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveOptionIndex((prev) => (prev < 2 ? prev + 1 : 2));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveOptionIndex((prev) => (prev > 0 ? prev - 1 : 0));
        } else if (e.key === "ArrowLeft" || e.key === "Escape") {
          e.preventDefault();
          setActiveSettingsId(null);
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (activeOptionIndex === 0) setRenamingId(activeSettingsId);
          if (activeOptionIndex === 1) { downloadPage(activeSettingsId); setActiveSettingsId(null); }
          if (activeOptionIndex === 2) { deletePage(activeSettingsId); setActiveSettingsId(null); }
        }
        return;
      }

      // Root menu navigation
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev < maxMenuIndex ? prev + 1 : maxMenuIndex));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "ArrowRight") {
        if (activeIndex > 0) {
          e.preventDefault();
          const optionId = notes[activeIndex - 1].id;
          setActiveSettingsId(optionId);
          setActiveOptionIndex(0);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex === 0) {
          createNewPage();
          closeMenu();
        } else {
          setCurrentPageId(notes[activeIndex - 1].id);
          closeMenu();
          document.getElementById("main-input-box")?.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, activeOptionIndex, activeSettingsId, notes, renamingId, currentPageId, updateTitle, deletePage, downloadPage, createNewPage, setCurrentPageId, closeMenu, setRenamingId]);

  return (
    <div className="absolute text-[14px] top-12 md:top-10 bg-[var(--bg-color)] left-3 md:left-0 transition-all duration-300 text-[var(--text-color)] w-[225px] rounded-lg border border-[var(--border)] z-50">
      <p
        onClick={() => {
          createNewPage();
          closeMenu();
        }}
        className={`flex gap-1 justify-between items-center px-3 w-full py-2 border-b border-[var(--border)] cursor-pointer rounded-lg rounded-b-none hover:bg-[var(--bg-color-secondary)] ${
          activeIndex === 0 && !activeSettingsId ? "bg-[var(--bg-color-secondary)]" : ""
        }`}
      >
        New Page
        <span className="text-[var(--text-color-secondary)] text-[12px]">
          Ctrl + K
        </span>
      </p>
      <ul className="list-none m-0 px-1 py-1 flex flex-col gap-[2px]">
        {notes.map((option, index) => {
          const isFocused = activeIndex === index + 1 && !activeSettingsId;
          const isRenaming = renamingId === option.id;
          const isSettingsOpen = activeSettingsId === option.id;

          return (
            <MenuTile
              key={option.id}
              option={option}
              isFocused={isFocused}
              isRenaming={isRenaming}
              setRenamingId={setRenamingId}
              isSettingsOpen={isSettingsOpen}
              setActiveSettingsId={setActiveSettingsId}
              setCurrentPageId={setCurrentPageId}
              closeMenu={closeMenu}
              activeOptionIndex={activeOptionIndex}
              updateTitle={updateTitle}
              downloadPage={downloadPage}
              deletePage={deletePage}
            />
          );
        })}
      </ul>
    </div>
  );
}

function MenuTile({
  option,
  isFocused,
  isRenaming,
  setRenamingId,
  isSettingsOpen,
  setActiveSettingsId,
  setCurrentPageId,
  closeMenu,
  activeOptionIndex,
  updateTitle,
  downloadPage,
  deletePage
}: any) {
  const [title, setTitle] = useState(option.title);

  const changeTitle = () => {
    if (!title) return;
    updateTitle(option.id, title);
    setRenamingId(null);
  };

  // Update local title if external options change
  useEffect(() => {
    setTitle(option.title);
  }, [option.title]);

  return (
    <li
      onClick={() => {
        if (isRenaming) return;
        setCurrentPageId(option.id);
        closeMenu();
      }}
      className={`button flex justify-between items-center px-2 gap-1 py-[4px] ${
        isFocused ? "bg-[var(--bg-color-secondary)] border-[1px] border-[var(--border)]" : "border-[1px] border-transparent"
      }`}
    >
      {isRenaming ? (
        <input
          autoFocus
          className="w-full rounded-md px-2 py-[2px] border-[1px] border-[var(--border)] focus:outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              e.stopPropagation();
              changeTitle();
            }
          }}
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
              startRenaming={() => setRenamingId(option.id)}
              id={option.id}
              closeSettings={() => setActiveSettingsId(null)}
              activeOptionIndex={activeOptionIndex}
              downloadPage={downloadPage}
              deletePage={deletePage}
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
  activeOptionIndex,
  downloadPage,
  deletePage
}: any) {
  const settings = [
    { title: "Rename", action: startRenaming },
    { title: "Download", action: () => downloadPage(id) },
    { title: "Delete", action: () => deletePage(id) },
  ];
  return (
    <div
      onClick={(e) => { e.stopPropagation(); closeSettings(); }}
      className="absolute text-[14px] top-5 bg-[var(--bg-color)] left-0 transition-all duration-300 text-[var(--text-color)] w-[160px] rounded-lg border border-[var(--border)] z-50 shadow-md"
    >
      <ul className="list-none m-0 flex flex-col gap-[2px] p-[4px]">
        {settings.map((item, index) => {
          const isFocused = activeOptionIndex === index;
          return (
            <li
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                item.action();
                closeSettings();
              }}
              style={{ color: item.title === "Delete" ? "red" : "" }}
              className={`button flex justify-between items-center px-3 py-[4px] ${isFocused ? "bg-[var(--bg-color-secondary)] border-[1px] border-[var(--border)]" : "border-[1px] border-transparent"}`}
            >
              {item.title}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default LeftMenu;
