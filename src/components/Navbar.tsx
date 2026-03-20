"use client";
import React, { useState, useEffect, useRef } from "react";
import LeftMenu from "./LeftMenu";
import RightMenu from "./RightMenu";

function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeftMenuOpen, setIsLeftMenuOpen] = useState(false);
  const [isRightMenuOpen, setIsRightMenuOpen] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const isMenuOpen = isLeftMenuOpen || isRightMenuOpen;

  function fadeAway() {
    if (window.innerWidth <= 768) return;
    if (isMenuOpen) return;
    
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 1500);
  }

  function show() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsVisible(true);
  }

  useEffect(() => {
    if (isMenuOpen) {
      show();
    } else {
      fadeAway();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isMenuOpen]);

  return (
    <div
      onMouseLeave={fadeAway}
      onMouseEnter={show}
      onClick={show}
      style={{ opacity: isVisible || isMenuOpen ? "100%" : "0%" }}
      className="fixed w-full top-0 left-0 flex justify-between p-1 md:p-4 items-center transition-opacity duration-1000 hover:duration-200 bg-[var(--bg-color)] z-[100]"
    >
      <LeftMenu reportOpenState={setIsLeftMenuOpen} />
      <RightMenu reportOpenState={setIsRightMenuOpen} />
    </div>
  );
}

export default Navbar;
