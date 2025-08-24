import React from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { Clapperboard } from "lucide-react";

import { cn } from "@/lib/utils";

const WrapButton = ({ className, children }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className={cn(
          "group cursor-pointer border group  bg-[#fffefe00] gap-2  h-[64px] flex items-center p-[11px] rounded-full",
          className
        )}
      >
        <div className="border border-[#393939] bg-[#ff6600]   h-[43px] rounded-full flex items-center justify-center text-white">
          <Clapperboard className="animate-spin " />
          <p className="font-medium tracking-tight mr-3">
            {children ? children : "Get Started"}
          </p>
        </div>
        <div className="text-[#3b3a3a] group-hover:ml-2  ease-in-out transition-all size-[26px] flex items-center justify-center rounded-full border-2 border-[#3b3a3a]  ">
          <ArrowRight
            size={18}
            className="group-hover:rotate-45 ease-in-out transition-all "
          />
        </div>
      </div>
    </div>
  );
};

export default WrapButton;
