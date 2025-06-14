"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { nanoid } from "nanoid";
import CryptoJS from "crypto-js";

interface NoteMeta {
  id: string;
  title: string;
}

interface NotesContextType {
  currentPageId: string | null;
  setCurrentPageId: (id: string) => void;
  pageText: string;
  setPageText: (text: string) => void;
  notes: NoteMeta[];
  createNewPage: (title?: string) => string;
  deletePage: (id: string) => void;
  updateTitle: (id: string, newTitle: string) => void;

  password: string; // Optional, for future use
  setPassword: (password: string) => void; // Optional, for future use

  initializeNotes: (pass: string) => void; // Optional, for future use
}

const NotesContext = createContext<NotesContextType>({} as NotesContextType);
const PREFIX_KEY = process.env.NEXT_PUBLIC_KEY || "default_key";

export const INDEX_KEY = "suju_note_pages";
const CURRENT_ID_KEY = "current_suju_note_id";
const PREFIX = "suju_note_";

export const NotesProvider = ({ children }: { children: React.ReactNode }) => {
  const [notes, setNotes] = useState<NoteMeta[]>([]);
  const [currentPageId, setCurrentPageId] = useState<string | null>(null);
  const [pageText, setPageText] = useState<string>("");
  const [password, setPassword] = useState<string>(""); // Optional, for future use

  const encrypt = (text: string): string => {
    const fullKey = PREFIX_KEY + password;
    return CryptoJS.AES.encrypt(text, fullKey).toString();
  };

  const decrypt = (cipherText: string): string => {
    try {
      const fullKey = PREFIX_KEY + password;
      const bytes = CryptoJS.AES.decrypt(cipherText, fullKey);
      const originalText = bytes.toString(CryptoJS.enc.Utf8);
      return originalText || "";
    } catch (err) {
      console.error("Decryption error:", err);
      return "";
    }
  };

  // Load notes index and current note ID
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem(INDEX_KEY) || "[]");
    const storedCurrentId = localStorage.getItem(CURRENT_ID_KEY);
    setNotes(storedNotes);
    if (
      storedCurrentId &&
      storedNotes.some((n: NoteMeta) => n.id === storedCurrentId)
    ) {
      setCurrentPageId(storedCurrentId);
    } else if (storedNotes.length > 0) {
      setCurrentPageId(storedNotes[0].id);
    }
  }, [password]);

  function initializeNotes(pass: string) {
    console.log("Initializing Notes");
    if (!pass) return;
    console.log(`pass is set to ${pass}, initializing notes...`);
    const storedNotes = JSON.parse(localStorage.getItem(INDEX_KEY) || "[]");
    if (storedNotes.length === 0) {
      const initialId = nanoid();
      const initialNotes: NoteMeta[] = [{ id: initialId, title: "Untitled" }];
      localStorage.setItem(INDEX_KEY, JSON.stringify(initialNotes));
      localStorage.setItem(`${PREFIX}${initialId}`, encrypt(""));
      setNotes(initialNotes);
      setCurrentPageId(initialId);
    } else {
      setNotes(storedNotes);
    }
  }

  // Save currentPageId when it changes
  useEffect(() => {
    if (currentPageId) {
      localStorage.setItem(CURRENT_ID_KEY, currentPageId);
    }
  }, [currentPageId]);

  // Load text for current note
  useEffect(() => {
    if (!currentPageId || !password) return;
    const encrypted = localStorage.getItem(`${PREFIX}${currentPageId}`);
    setPageText(encrypted ? decrypt(encrypted) : "");
  }, [currentPageId, password]);

  // Save current note text
  useEffect(() => {
    if (!currentPageId || !password) return;
    if (currentPageId) {
      localStorage.setItem(`${PREFIX}${currentPageId}`, encrypt(pageText));
    }
  }, [pageText, currentPageId]);

  const createNewPage = (title = "Untitled") => {
    if (!password) return "";
    const id = nanoid();
    const updatedNotes = [...notes, { id, title }];
    setNotes(updatedNotes);
    localStorage.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
    localStorage.setItem(`${PREFIX}${id}`, encrypt(""));
    setCurrentPageId(id);
    return id;
  };

  const deletePage = (id: string) => {
    if (!password) return;
    if (id === null || id === undefined || id === "") return;
    localStorage.removeItem(`${PREFIX}${id}`);
    const updatedNotes = notes.filter((n) => n.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
    if (id === currentPageId) {
      const nextId = updatedNotes[0]?.id || null;
      setCurrentPageId(nextId);
    }
  };

  const updateTitle = (id: string, newTitle: string) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, title: newTitle } : note
    );
    setNotes(updatedNotes);
    localStorage.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
  };

  return (
    <NotesContext.Provider
      value={{
        currentPageId,
        setCurrentPageId,
        pageText,
        setPageText,
        notes,
        createNewPage,
        deletePage,
        updateTitle,
        password,
        setPassword,
        initializeNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
