"use client";
import { useNotes } from "@/context/NotesContext";
import { usePassword, PasswordStateEnum } from "@/context/PasswordContext";
import React, { useRef } from "react";

function PasswordPopup() {
  const { state, setState } = usePassword();
  const { setPassword, initializeNotes } = useNotes();
  const passInput = useRef<HTMLInputElement>(null);

  function setPassHandler() {
    console.log("Setting Password");
    if (passInput.current) {
      console.log("Password Input Found", passInput.current.value);
      const password = passInput.current.value;
      setPassword(password);
      if (state === PasswordStateEnum.UNINITIALIZED) {
        initializeNotes(password);
      }
      setState();
    }
  }
  if (state === PasswordStateEnum.SET) return null;
  return (
    <div
      style={{ backdropFilter: "blur(3px)" }}
      className="fixed flex justify-center items-center bg-black/10 top-0 left-0 w-screen h-screen z-1000 transition-all duration-300"
    >
      <div className="flex flex-col justify-center items-center h-full">
        <div className="bg-white p-6 rounded-xl  max-w-md w-full ">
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
            className="w-full normal-bold p-2 px-3 border focus:outline-none border-gray-300 rounded-xl mb-4"
          />
          <button
            onClick={() => {
              setPassHandler();
            }}
            className="w-full bg-[#ffca0b] rounded-xl cursor-pointer text-white p-2 hover:bg-[#ffbb1b] transition-colors"
          >
            {state == PasswordStateEnum.UNINITIALIZED
              ? "Set Password"
              : "Unlock Notes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PasswordPopup;
