"use client";
import { useNotes } from "@/context/NotesContext";
import { useSettings } from "@/context/SettingsContext";
import React from "react";

function InputBox() {
  const { pageText, setPageText } = useNotes();
  const { spellCheck } = useSettings();

  return (
    <textarea
      id="main-input-box"
      onChange={(e) => {
        const target = e.target as HTMLTextAreaElement;
        setPageText(target.value);
      }}
      spellCheck={spellCheck}
      value={pageText}
      className="w-full px-4 resize-none outline-0 caret-[var(--main-color)] border-0 max-w-2xl mono h-full py-16 md:py-20 print:py-10 print:!font-[Arial] text-lg/normal md:text-xl/relaxed break-words"
      contentEditable
      suppressContentEditableWarning={true}
    ></textarea>
  );
}

export default InputBox;
