"use client";
import { useNotes } from "@/context/NotesContext";
import React from "react";

function InputBox() {
  const { pageText, setPageText } = useNotes();

  return (
    <textarea
      onChange={(e) => {
        const target = e.target as HTMLTextAreaElement;
        setPageText(target.value);
      }}
      value={pageText}
      className="w-full resize-none outline-0 border-0 max-w-3xl mono h-full py-20 text-xl/relaxed break-words"
      contentEditable
      suppressContentEditableWarning={true}
    ></textarea>
  );
}

export default InputBox;
