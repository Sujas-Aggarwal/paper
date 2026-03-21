"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { nanoid } from "nanoid";
import CryptoJS from "crypto-js";
import { usePassword } from "./PasswordContext";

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
  downloadPage: (id: string) => void;

  password: string;
  setPassword: (password: string) => void;
  checkPassword: (input: string) => boolean;

  initializeNotes: (pass: string) => void;
  logout: () => void;
}

const NotesContext = createContext<NotesContextType>({} as NotesContextType);

export const INDEX_KEY = "suju_note_pages";
const SESSION_KEY = "suju_session";
const SESSION_EXPIRY_DAYS = 7;
const PREFIX_KEY = process.env.NEXT_PUBLIC_KEY || "default_key";
const CURRENT_ID_KEY = "current_suju_note_id";
const PREFIX = "suju_note_";
const KNOWN_HEADER = "__SUJU__::";

export const NotesProvider = ({ children }: { children: React.ReactNode }) => {
  const [notes, setNotes] = useState<NoteMeta[]>([]);
  const [currentPageId, setCurrentPageId] = useState<string | null>(null);
  const [pageText, setPageText] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { setState, logout: passwordLogout } = usePassword();

  useEffect(() => {
    const session = window.localStorage?.getItem(SESSION_KEY);
    if (session) {
      try {
        const { password, expiry } = JSON.parse(session);
        if (expiry > Date.now()) {
          setPassword(password);
          setState();
        } else {
          window.localStorage?.removeItem(SESSION_KEY);
        }
      } catch (err) {
        console.error("Failed to parse session", err);
      }
    }
  }, []);

  const encrypt = (text: string): string => {
    const fullKey = PREFIX_KEY + password;
    const payload = KNOWN_HEADER + text;
    return CryptoJS.AES.encrypt(payload, fullKey).toString();
  };

  const decrypt = (cipherText: string): string | null => {
    try {
      const fullKey = PREFIX_KEY + password;
      const bytes = CryptoJS.AES.decrypt(cipherText, fullKey);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      if (!decrypted.startsWith(KNOWN_HEADER)) return null;
      return decrypted.slice(KNOWN_HEADER.length);
    } catch (err) {
      console.error("Decryption failed:", err);
      return null;
    }
  };

  const downloadPage = (id: string) => {
    // getting file name
    const file = notes.find((item) => item.id === id);
    if (!file) return;
    const filename = file.title;
    // get page content
    const encrypted = window.localStorage?.getItem(`${PREFIX}${id}`);
    let content = "";
    if (!encrypted) return;
    const decrypted = decrypt(encrypted || "");
    if (decrypted !== null) {
      content = decrypted;
    }

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const checkPassword = (input: string): boolean => {
    if (!currentPageId || !input) return false;
    const encrypted = window.localStorage?.getItem(`${PREFIX}${currentPageId}`);
    if (!encrypted) return false;

    const fullKey = PREFIX_KEY + input;
    try {
      const bytes = CryptoJS.AES.decrypt(encrypted, fullKey);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      if (!decrypted.startsWith(KNOWN_HEADER)) return false;
      // success, set state
      setPassword(input);
      setPageText(decrypted.slice(KNOWN_HEADER.length));

      // Save session for 7 days
      const expiry = Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
      window.localStorage?.setItem(
        SESSION_KEY,
        JSON.stringify({ password: input, expiry })
      );

      return true;
    } catch {
      return false;
    }
  };

  const initializeNotes = (pass: string) => {
    if (!pass) return;
    const storedNotes = JSON.parse(window.localStorage?.getItem(INDEX_KEY) || "[]");
    if (storedNotes.length === 0) {
      const initialId = nanoid();
      const initialNotes: NoteMeta[] = [{ id: initialId, title: "Untitled" }];
      window.localStorage?.setItem(INDEX_KEY, JSON.stringify(initialNotes));
      window.localStorage?.setItem(`${PREFIX}${initialId}`, encrypt(""));
      setNotes(initialNotes);
      setCurrentPageId(initialId);
    } else {
      setNotes(storedNotes);
    }

    // Save initial session
    const expiry = Date.now() + SESSION_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
    window.localStorage?.setItem(
      SESSION_KEY,
      JSON.stringify({ password: pass, expiry })
    );
  };

  useEffect(() => {
    const storedNotes = JSON.parse(window.localStorage?.getItem(INDEX_KEY) || "[]");
    const storedCurrentId = window.localStorage?.getItem(CURRENT_ID_KEY);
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

  useEffect(() => {
    if (currentPageId) {
      window.localStorage?.setItem(CURRENT_ID_KEY, currentPageId);
    }
  }, [currentPageId]);

  useEffect(() => {
    if (!currentPageId || !password) return;
    const encrypted = window.localStorage?.getItem(`${PREFIX}${currentPageId}`);
    const decrypted = decrypt(encrypted || "");
    if (decrypted !== null) {
      setPageText(decrypted);
    }
  }, [currentPageId, password]);

  useEffect(() => {
    if (!currentPageId || !password) return;
    window.localStorage?.setItem(`${PREFIX}${currentPageId}`, encrypt(pageText));
  }, [pageText, currentPageId]);

  const createNewPage = (title = "Untitled") => {
    if (!password) return "";
    const id = nanoid();
    const updatedNotes = [...notes, { id, title }];
    setNotes(updatedNotes);
    window.localStorage?.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
    window.localStorage?.setItem(`${PREFIX}${id}`, encrypt(""));
    setCurrentPageId(id);
    return id;
  };

  const deletePage = (id: string) => {
    if (!password || !id) return;
    window.localStorage?.removeItem(`${PREFIX}${id}`);
    const updatedNotes = notes.filter((n) => n.id !== id);
    setNotes(updatedNotes);
    window.localStorage?.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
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
    window.localStorage?.setItem(INDEX_KEY, JSON.stringify(updatedNotes));
  };

  const logout = () => {
    setPassword("");
    setPageText("");
    setCurrentPageId(null);
    window.localStorage?.removeItem(SESSION_KEY);
    passwordLogout();
  };

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        createNewPage();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
        e.preventDefault();
        logout();
      } else if (e.ctrlKey) {
        if (e.shiftKey) return;
        const key = parseInt(e.key);
        if (isNaN(key)) return;
        e.preventDefault();
        if (key <= notes.length && key > 0) {
          setCurrentPageId(notes[key - 1].id);
        }
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [createNewPage, notes, logout]);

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
        checkPassword,
        downloadPage,
        logout,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
