"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center font-sans overflow-x-hidden">
      {/* ======= TOP MENU ======= */}
      <nav className="flex flex-wrap justify-center bg-[#0078b3] text-[3vw] sm:text-[13px] font-semibold w-full max-w-[1200px]">
        {[
          "HOME",
          "ABOUT",
          "MODELS",
          "MERCHANDISE",
          "EVENTS",
          "GALLERY",
          "CONTACT",
        ].map((item) => (
          <button
            key={item}
            className="px-2 sm:px-3 py-2 hover:bg-[#0096e0] transition-colors"
          >
            {item}
          </button>
        ))}
      </nav>

      {/* ======= MAIN CONTENT ======= */}
      <div className="flex flex-col items-center mt-6 text-center px-2">
        <h1 className="text-[5vw] sm:text-2xl font-bold">
          ASRI LUCKYSTRIKE GARAGE
        </h1>

        <div className="mt-4 border border-[#222] bg-black w-full max-w-[900px]">
          <Image
            src="/assets/images/DEMO.jpg"
            alt="Yamaha RD350 website screenshot"
            width={900}
            height={600}
            className="w-full h-auto"
            priority
          />
        </div>

        {/* ======= FOOTER SECTION ======= */}
        <div className="mt-4 text-[3vw] sm:text-[14px] leading-6">
          <p>
            <span className="text-gray-300">Version:</span>{" "}
            <span role="img" aria-label="malaysia">
              MY
            </span>{" "}
            &nbsp;&nbsp; Last update the 12th of October 2024:&nbsp;
            <a href="#" className="text-cyan-400 hover:underline">
              NEWS
            </a>
          </p>

          <p>
            This is a recreation inspired by rd350lc.net{" "}
            <span role="img" aria-label="malaysia">
              MY
            </span>
          </p>

          <div className="mt-3 text-yellow-400 font-bold text-[5vw] sm:text-lg">
            ! WANTED !
          </div>

          <p className="text-sm sm:text-[14px] mt-3 text-gray-300 break-words px-2">
            Any enquiries or quotation do contact:{" "}
            <a
              href="mailto:asriluckystrikegarage@gmail.com"
              className="text-yellow-300 hover:underline"
            >
              asriluckystrikegarage@gmail.com
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
