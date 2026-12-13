import React from "react";

function ComingSoon() {
  return (

      <div className="relative flex min-h-[100vh] items-center justify-center overflow-hidden bg-black px-5 py-16">
        {/* Background glow */}
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#6F4FA0]/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#5DC9DE]/15 blur-[120px]" />

        {/* Main card */}
        <div className="relative w-full max-w-3xl text-center  sm:px-12">
          {/* Decorative circles */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#5DC9DE]/10" />
          <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-[#6F4FA0]/20" />

          <div className="relative z-10">
            {/* Trophy */}
            <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-[#5DC9DE]/30 bg-[#5DC9DE]/10 shadow-[0_0_50px_rgba(93,201,222,0.15)]">
              <span className="text-6xl">🏆</span>
            </div>

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#5DC9DE]/30 bg-[#5DC9DE]/10 px-5 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#5DC9DE]" />
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#5DC9DE]">
                Coming Soon
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
              The Stage is Almost Yours!
              <span className="mt-2 text-cyan"> </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              Every artist deserves their moment in the spotlight. We're
              preparing the leaderboard to celebrate the talent, creativity, and
              achievements of our amazing Community.
            </p>

            {/* Bottom section */}
            <div className="mt-10 flex flex-col items-center justify-center gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-gray-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#5DC9DE]" />
                GREAT THINGS ARE ON THE WAY
              </div>

              <div className="mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-gray-700">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-[#5DC9DE] to-[#6F4FA0]" />
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default ComingSoon;
