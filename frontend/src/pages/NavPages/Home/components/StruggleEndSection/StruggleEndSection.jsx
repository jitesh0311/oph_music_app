import React, { useEffect, useState } from "react";
import axiosApi from "../../../../../conf/axios.js";
import Music2 from "../../../../../../public/assets/images/music2.png";
import Elipse from "../../../../../../public/assets/images/elipse.png";
import CustomVideoPlayer from "../../../../../components/CustomVideoPlayer/CustomVideoPlayer";

const StruggleEndsSection = () => {
  const [aboutUs, setAboutUs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const response = await axiosApi.get("/about-us");
        setAboutUs(response.data.data);
        console.log("about us data", response.data.data);
        console.log("thumbnail URL:", response.data.data?.about_us_thumbnail);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutUs();
  }, []);

  if (loading)
    return <div className="bg-black text-white py-16 px-4">Loading...</div>;

  return (
    aboutUs && (
      <div className="bg-black relative text-white py-16">
        <img
          src={Music2}
          className="absolute z-0 md:z-20 right-0 w-[300px]"
          alt=""
        />
        <img
          src={Elipse}
          className="absolute z-0 md:z-10 right-0 -top-[300px] w-[400px]"
          alt=""
        />
        <div className="container px-3 sm:px-4 md:px-16 lg:px-16 mx-auto">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-8 items-center">
            <div className="relative group w-full overflow-hidden">
              <CustomVideoPlayer
                src={aboutUs.about_us_video}
                poster={aboutUs.about_us_thumbnail}
                className="w-full h-[250px] sm:h-[300px] md:h-[400px] rounded-xl"
                showPlayButtonOverlay={true}
                pauseOtherVideos={true}
              />
            </div>


            <div className="space-y-4">
              <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-center md:text-left">
                ABOUT <span className="lg:text-[#5DC9DE]">OPH COMMUNITY </span>
              </h2>
              </div>
              
              <h3
                className="text-gray-400 text-center md:text-left"
                style={{
                  fontWeight: 300,
                  fontSize: "clamp(14px, 3.5vw, 20px)",
                  lineHeight: "170%",
                  letterSpacing: "0px",
                }}
              >
                {aboutUs.about_us_desc}
              </h3>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default StruggleEndsSection;
