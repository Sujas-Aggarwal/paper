"use client";

import { INDEX_KEY } from "./NotesContext";

import { createContext, useState, useContext, useEffect } from "react";

export enum PasswordStateEnum {
  UNSET = 0,
  SET = 1,
  UNINITIALIZED = 2,
}
type PasswordState = PasswordStateEnum;

interface PasswordContextType {
  state: PasswordState;
  setState: () => void;
  logout: () => void;
}

const PasswordContext = createContext<PasswordContextType>({
  state: PasswordStateEnum.UNSET,
  setState: () => {},
  logout: () => {},
});

export const PasswordProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, setTheState] = useState<PasswordState>(PasswordStateEnum.UNSET);
  useEffect(() => {
    const storedState = window.localStorage?.getItem(INDEX_KEY);
    if (!storedState) {
      setTheState(PasswordStateEnum.UNINITIALIZED);
    }
  }, []);

  function setState() {
    setTheState(PasswordStateEnum.SET);
  }

  function logout() {
    setTheState(PasswordStateEnum.UNSET);
  }

  return (
    <PasswordContext.Provider value={{ state, setState, logout }}>
      {children}
    </PasswordContext.Provider>
  );
};

export const usePassword = () => useContext(PasswordContext);
