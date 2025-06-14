import InputBox from "@/components/InputBox";
import PasswordPopup from "@/components/PasswordPopup";
import React from "react";
import LeftMenu from "@/components/LeftMenu";
import RightMenu from "@/components/RightMenu";

function Home() {
  return (
    <main className="flex h-screen justify-center items-center w-full">
      <PasswordPopup />
      <LeftMenu />
      <InputBox />
      <RightMenu />
    </main>
  );
}

export default Home;
