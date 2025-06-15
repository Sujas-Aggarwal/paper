"use client";
import React, { useState } from "react";
import LeftMenu from "./LeftMenu";
import RightMenu from "./RightMenu";

function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  let timer: NodeJS.Timeout;
  function fadeAway() {
    if (window.innerWidth<=768) return;
    timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);
  }
  function show() {
    clearTimeout(timer);
    setIsVisible(true);
  }
  return (
    <div
      onMouseLeave={fadeAway}
      onMouseEnter={show}
      onClick={show}
      style={{ opacity: isVisible ? "100%" : "0%" }}
      className="fixed w-full top-0 left-0 flex justify-between p-1 md:p-4 items-center transition-opacity duration-1000 hover:duration-200 bg-[var(--bg-color)]"
    >
      <LeftMenu />
      <RightMenu />
    </div>
  );
}

export default Navbar;
