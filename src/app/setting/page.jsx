"use client";
import { Navbar } from "@/components/utils/Navbar";
import React from "react";
import { useContext, useEffect } from "react";
import AppContext from "@/Contexts/AppContext";
function page() {
  const { setSelected } = useContext(AppContext);
  useEffect(() => {
    setSelected(3);
  });
  return (
    <div className="w-screen h-screen flex flex-col items-center">
      <Navbar />I am settign .
    </div>
  );
}

export default page;
