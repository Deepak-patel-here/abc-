"use client";
import { Navbar } from "@/components/utils/Navbar";
import React from "react";
import { useContext, useEffect } from "react";
import AppContext from "@/Contexts/AppContext";

function Support() {
  const { setSelected } = useContext(AppContext);
  useEffect(() => {
    setSelected(4);
  });
  return (
    <div className="w-screen h-screen flex flex-col items-center">
      <Navbar />I am customer care page.
    </div>
  );
}

export default Support;
