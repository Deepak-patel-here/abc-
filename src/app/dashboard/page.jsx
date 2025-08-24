"use client";
import { Navbar } from "@/components/utils/Navbar";
import { useContext, useEffect } from "react";
import AppContext from "@/Contexts/AppContext";
import Dashboardoptions from "@/components/utils/Dashboardoptions";
function Dashboard() {
  const { setSelected } = useContext(AppContext);
  useEffect(() => {
    setSelected(0);
  });
  return (
    <div className="w-screen h-screen flex flex-col items-center">
      <Navbar />
      <Dashboardoptions/>

    </div>
  );
}

export default Dashboard;
