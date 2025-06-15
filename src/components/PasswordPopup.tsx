"use client";
import { useNotes } from "@/context/NotesContext";
import { usePassword, PasswordStateEnum } from "@/context/PasswordContext";
import React, { useRef, useState } from "react";

function PasswordPopup() {
  const { state, setState } = usePassword();
  const { password, setPassword, initializeNotes, checkPassword } = useNotes();
  const passInput = useRef<HTMLInputElement>(null);
  const [erorr, setErorr] = useState(""); // the error in erorr is intentional baby

  function setPassHandler() {
    if (passInput.current) {
      const password = passInput.current.value;
      // check the password first
      if (state !== PasswordStateEnum.UNINITIALIZED) {
        if (!checkPassword(password)) {
          setErorr("Wrong Password! Shoo.. Go Away Fraud!");
          passInput.current.value = "";
          passInput.current.focus();
          return;
        }
        return;
      }
      setPassword(password);
      if (state === PasswordStateEnum.UNINITIALIZED) {
        initializeNotes(password);
      }
      setState();
    }
  }
  if (state === PasswordStateEnum.SET || password) return null;
  return (
    <div
      style={{ backdropFilter: "blur(3px)" }}
      className="fixed flex justify-center items-center dark:bg-black/10 top-0 left-0 w-screen h-screen z-1000 transition-all duration-300"
    >
      <div className="flex flex-col justify-center items-center h-full p-4">
        <div className="bg-[var(--bg-color)] border border-[var(--border)] p-6 rounded-xl  max-w-md w-full ">
          {erorr && (
            <p className="text-xs text-red-400 pb-2 text-center">{erorr}</p>
          )}
          <p className="text-lg font-bold mb-4">
            {state === PasswordStateEnum.UNSET
              ? "Enter Password to Access Your Notes"
              : "Setup a Password to Safeguard your Notes"}
          </p>

          <input
            ref={passInput}
            type="password"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setPassHandler();
              }
            }}
            autoFocus
            placeholder="Enter your password"
            className="w-full text-[var(--text-color)] normal-bold p-2 px-3 border focus:outline-none border-[var(--border)] rounded-lg mb-4"
          />

          <button
            onClick={() => {
              setPassHandler();
            }}
            className="w-full bold border border-[var(--main-color)]   bg-[var(--main-color)] rounded-lg cursor-pointer text-black p-2  transition-colors"
          >
            {state == PasswordStateEnum.UNINITIALIZED
              ? "Set Password"
              : "Access Pages"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PasswordPopup;
