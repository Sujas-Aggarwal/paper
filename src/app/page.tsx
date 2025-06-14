import HoverMenu from "@/components/HoverMenu";
import InputBox from "@/components/InputBox";
import PasswordPopup from "@/components/PasswordPopup";
import Sidebar from "@/components/Sidebar";
import React from "react";

function Home() {
  return (
    <main className="flex h-screen justify-center items-center w-full">
      <PasswordPopup />
      <Sidebar />
      <InputBox />
      <HoverMenu />
    </main>
  );
}

export default Home;
