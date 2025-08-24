"use client";
import { Navbar } from "@/components/utils/Navbar";
import React from "react";
import { useContext, useEffect } from "react";
import AppContext from "@/Contexts/AppContext";
function Canvas() {
  const { setSelected } = useContext(AppContext);
  useEffect(() => {
    setSelected(1);
  });
  return (
    <div className="w-screen h-screen flex flex-col items-center">
      <Navbar />
      I am canvas
    </div>
  );
}

export default Canvas;
