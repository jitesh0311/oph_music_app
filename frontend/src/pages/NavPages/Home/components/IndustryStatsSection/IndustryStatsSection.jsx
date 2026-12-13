import React, { useEffect, useState } from "react";
import axiosApi from "../../../../../conf/axios";

const IndustryStats = () => {
  const [stats, setStats] = useState([
    { id: 1, value: "0", param: "num_of_artist_connections" },
    { id: 2, value: "0", param: "num_of_songs" },
    { id: 3, value: "0", param: "num_of_audience" },
  ]);

  useEffect(() => {
    const fetchSupportingNumbers = async () => {
      try {
        const response = await axiosApi.get("/getsupport");
        const numbers = response.data.data?.[0]; // grab first item in array
        console.log("ni", numbers);
        if (numbers) {
          setStats([
            {
              id: 1,
              value: numbers.total_artists.toLocaleString() + "%",
              param: "num_of_artist_connections",
            },
            {
              id: 2,
              value: numbers.total_songs.toLocaleString() + "%",
              param: "num_of_songs",
            },
            {
              id: 3,
              value: numbers.total_audience.toLocaleString() + "%",
              param: "num_of_audience",
            },
          ]);
        }
      } catch (err) {
        console.error("Error fetching supporting numbers:", err);
      }
    };

    fetchSupportingNumbers();
  }, []);

  return (
    <div className="bg-black relative px-4 lg:px-16 text-white py-[20px] lg:py-24 w-full">
      {/* Glow Effect */}
      <svg
        className="absolute h-[800px] -top-[400px] right-0"
        width="595"
        height="1088"
        viewBox="0 0 595 1088"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g opacity="0.3" filter="url(#filter0_f_85_3832)">
          <circle cx="544" cy="544" r="204" fill="#6F4FA0" />
        </g>
        <defs>
          <filter
            id="filter0_f_85_3832"
            x="0"
            y="0"
            width="1088"
            height="1088"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="170"
              result="effect1_foregroundBlur_85_3832"
            />
          </filter>
        </defs>
      </svg>

      <div className="lg:container lg:mx-auto">
        <div>
          <h2 className="text-3xl lg:text-6xl font-bold mb-[20px] lg:mb-8">
            THE PROMISES THAT MATTERS
            <br />
            <span className="text-white lg:text-[#5DC9DE]">
              NO HIDDEN CONDITIONS.{" "}
            </span>
            WHERE YOU CAN SEE IT.
          </h2>

          <div className="lg:flex justify-between">
            <div>
              <p className="text-gray-400 mb-12 max-w-md">
                Before you explore the features, know these three factors. They
                define our promise to you. If any of them changes, so does the
                promise. Putting them right here - clear, upfront, and
                accountable.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="w-full lg:w-[unset] lg:grid flex flex-col items-center lg:grid-cols-3 gap-6">
          {stats.map((stat, index) =>
            stat.id <= 3 ? (
              <div
                key={index}
                className={
                  index === 1
                    ? "bg-transparent w-[100%] lg:w-[80%] lg:w-auto rounded-xl p-6 transition-colors bg-gradient-to-b from-cyan-800/50 to-white/5 border-b-2 border-l border-r border-cyan-700 shadow-lg"
                    : "bg-transparent w-[100%] lg:w-[80%] lg:w-auto rounded-xl p-6 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg"
                }
              >
                <h3
                  className={`text-3xl lg:text-4xl font-bold mb-3 ${index === 1 ? "text-[#5DC9DE]" : "text-white"
                    }`}
                >
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-sm xl:text-base">
                  {stat.param === "num_of_artist_connections"
                    ? "Income of Your Earnings"
                    : stat.param === "num_of_songs"
                      ? "Commission on Your Work"
                      : "Off on Every Events"}
                </p>
              </div>
            ) : null,
          )}
        </div>
      </div>
    </div>
  );
};

export default IndustryStats;
