import React from "react";
import assest from "@/assets/assets";
import { CardCarousel } from "@/components/ui/card-carousel.jsx";
import { Video } from "lucide-react";

function Dashboardoptions() {
  const images = [
    { src: assest.img1.src, alt: "Image 1" },
    { src: assest.img5.src, alt: "Image 2" },
    { src: assest.img3.src, alt: "Image 3" },
    { src: assest.img4.src, alt: "Image 3" },
    { src: assest.img2.src, alt: "Image 3" },
    { src: assest.img8.src, alt: "Image 3" },
    { src: assest.img6.src, alt: "Image 3" },
  ];
  return (
    <div className="w-full h-3/4  flex justify-between items-center ">
   
      <div className="w-5/10  h-full flex flex-col justify-center pl-10 gap-7 ">
       <div>
                <h3 className="text-5xl/normal opacity-85 font-bold tracking-tight">
                  Collab Canvas
                </h3>
                <p>Plan. Design. Build. Together —anywhere</p>
              </div>
        <h1 className="text-4xl/normal ">
          Start your meeting and bring your ideas to life in real time{" "}
        </h1>
        {/* <p className="text-gray-500 text-xl">
          Plan, Design, Build Together from anywhere with Collab Canvas
        </p> */}
        <div className="flex gap-5">
          <button className="border px-4 py-3 rounded-4xl cursor-pointer bg-blue-600 border-blue-500 text-white flex justify-around items-center gap-2">
            <Video />
            <p>Create a new Room</p>
          </button>
          <div className="flex h-fit w-1/2 gap-4 ">
            <input
              type="text"
              placeholder="Enter a Room code."
              className="border outline rounded border-black w-7/8 py-3 px-5"
            />
            <button className="text-gray-400 cursor-pointer">Join</button>
          </div>
        </div>
      </div>

         <div className="w-5/10 h-full ">
        <CardCarousel images={images} />
      </div>
    </div>
  );
}

export default Dashboardoptions;
