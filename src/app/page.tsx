import InputBox from "@/components/InputBox";
import PasswordPopup from "@/components/PasswordPopup";
import React from "react";
import Navbar from "@/components/Navbar";

function Home() {
  return (
    <main className="flex h-screen justify-center items-center w-full">
      <PasswordPopup />
      <Navbar/>
      <InputBox />
    </main>
  );
}

export default Home;
