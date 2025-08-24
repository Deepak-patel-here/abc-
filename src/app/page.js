"use client" ;
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ImageCursorTrail from "@/components/ui/image-cursortrail.jsx";
import assets from "@/assets/assets.jsx";

export default function Home({isAuth}) {

  const router = useRouter();
  const navigateToDest = ()=>{
      router.push("/dashboard");
  }
  useEffect(()=>{
    if(isAuth) router.push("/dashboard");
  })

  return (
    <div className="h-screen flex w-screen bg-[url(/bg.png)] bg-cover bg-center ">
      <ImageCursorTrail
        items={assets?.imagesSet}
        maxNumberOfImages={5}
        distance={25}
        imgClass="sm:w-40 w-28 sm:h-48 h-36  "
        className=" w-screen h-screen rounded-3xl "
      >
        <article className="relative z-50 flex flex-col items-center justify-center ">
          <p className="text-xl text-gray-500">Welcome to </p>
          <h1 className="text-5xl font-semibold text-blue-700">Collab Canvas</h1>
          <h1 className="max-w-2xl text-center text-5xl font-semibold tracking-tight ">
            Where ideas come alive on a shared canvas.
          </h1>
         <button className="w-fit px-4 py-2 h-fit rounded-3xl border border-black text-xl mt-5 transition-all ease-in duration-100 hover:border-[#ffffff00] hover:bg-orange-500 hover:text-white cursor-pointer" onClick={navigateToDest}>Get Started </button>
        </article>
      </ImageCursorTrail>
    </div>
  );
}
