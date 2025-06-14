import React from "react";
function LeftMenu() {
  return (
    <div className="fixed top-6 left-6">
      <div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-gallery-horizontal-end h-5 w-5 transition-all"
        >
          <path d="M2 7v10"></path>
          <path d="M6 5v14"></path>
          <rect width="12" height="18" x="10" y="3" rx="2"></rect>
        </svg>
      </div>
    </div>
  );
}

export default LeftMenu;
