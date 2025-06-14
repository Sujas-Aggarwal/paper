"use client";
import { useNotes } from "@/context/NotesContext";
import { useSettings } from "@/context/SettingsContext";
import React from "react";

function InputBox() {
  const { pageText, setPageText } = useNotes();
  const { spellCheck } = useSettings();

  return (
    <textarea
      onChange={(e) => {
        const target = e.target as HTMLTextAreaElement;
        setPageText(target.value);
      }}
      spellCheck={spellCheck}
      data-gramm={spellCheck}
      data-gramm_editor={spellCheck}
      data-enable-grammarly={spellCheck}
      value={pageText}
      className="w-full  resize-none outline-0 border-0 max-w-3xl mono h-full py-20 text-xl/relaxed break-words"
      contentEditable
      suppressContentEditableWarning={true}
    ></textarea>
  );
}

export default InputBox;
