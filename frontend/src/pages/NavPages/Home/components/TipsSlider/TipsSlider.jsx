import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import { Image, Shimmer } from "react-shimmer";
import "./TipsSlider.css";
import Struggle from "../../../../../../public/assets/images/struggle.png";
import Elipse3 from "../../../../../../public/assets/images/elipse3.png";
import axiosApi from "../../../../../conf/axios";
import PortraitVideoModal from "../../../Resources/components/PortraitVideoModal";

const TipsSlider = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [tips, setTips] = useState([]);
  const videoRef = useRef(null);
  const sliderRef = useRef(null);
  const dragStartPos = useRef({ x: 0, y: 0 });

  // ✅ Fetch podcasts data
  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const res = await axiosApi.get("/allStories");
        console.log("📡 Podcasts response:", res.data);

        if (Array.isArray(res.data)) {
          console.log("✅ Setting tips from res.data, count:", res.data.length);
          setTips(res.data);
        } else if (Array.isArray(res.data.data)) {
          console.log("✅ Setting tips from res.data.data, count:", res.data.data.length);
          setTips(res.data.data);
        } else {
          console.log("⚠️ No valid data found, setting empty array");
          setTips([]);
        }
      } catch (error) {
        console.error("❌ Error fetching podcasts:", error);
        setTips([]);
      }
    };

    fetchPodcasts();
  }, []);

  const reelsData = tips;
  
  /** Disable infinite mode and prevent sliding beyond available content */
  const canSlide = reelsData.length > 3;

  const settings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: reelsData.length >= 3 ? 3 : reelsData.length,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    pauseOnHover: true,
    swipe: canSlide,
    swipeToSlide: canSlide,
    draggable: canSlide,
    touchMove: canSlide,
    touchThreshold: 10,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: reelsData.length >= 3 ? 3 : reelsData.length,
          swipe: reelsData.length > 3,
          draggable: reelsData.length > 3,
          infinite: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: reelsData.length >= 2 ? 2 : reelsData.length,
          swipe: reelsData.length > 2,
          draggable: reelsData.length > 2,
          infinite: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          swipe: reelsData.length > 1,
          draggable: reelsData.length > 1,
          infinite: false,
        },
      },
    ],
  };

  const openModal = (videoUrl) => {
    setSelectedVideo(videoUrl);
    setIsModalOpen(true);
    setIsPlaying(true);
    setTimeout(() => {
      if (modalVideoRef.current && modalVideoRef.current.play) {
        modalVideoRef.current
          .play()
          .catch((err) => console.error("Play error:", err));
      }
    }, 100);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedVideo("");
    setIsPlaying(false);
  };

  const modalVideoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };
    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <div className="bg-black relative">
      <img
        src={Struggle}
        className="absolute right-0 w-[300px] -top-[0]"
        alt=""
      />
      <img
        src={Elipse3}
        className="absolute right-0 w-[300px] -top-[250px]"
        alt=""
      />

      <div className="mx-auto">
        <div className="container px-4 lg:px-16 xl:px-16 text-white py-10 w-full">
          <h2 className="text-3xl lg:text-5xl font-bold mb-2 uppercase">
            Real Artists.<span className="lg:text-[#5DC9DE]"> Real Stories. </span>
            Real Journeys.{" "}
          </h2>
          <p className="text-gray-400 max-w-4xl">
            The struggle. The first song. The first earning. The first stage. No
            perfect setups. No overnight - success. Just artists in their own
            spaces, sharing how they started, what they earned, what went wrong,
            and what they wish they knew earlier.
          </p>
        </div>

        {/* Desktop - Original Slider */}
        <div className="hidden md:block relative px-4 mb-16">
          {tips.length > 0 && (
            <Slider ref={sliderRef} {...settings} className="tips-slider">
              {tips.map((tip) => (
                <div key={tip.id} className="px-2">
                  <div
                    className="relative rounded-lg overflow-hidden aspect-[3/4.5] cursor-pointer"
                    onMouseDown={(e) => {
                      dragStartPos.current = { x: e.clientX, y: e.clientY };
                    }}
                    onMouseUp={(e) => {
                      const deltaX = Math.abs(
                        e.clientX - dragStartPos.current.x,
                      );
                      const deltaY = Math.abs(
                        e.clientY - dragStartPos.current.y,
                      );
                      if (deltaX < 10 && deltaY < 10) {
                        openModal(tip.video_url);
                      }
                    }}
                    onTouchStart={(e) => {
                      dragStartPos.current = {
                        x: e.touches[0].clientX,
                        y: e.touches[0].clientY,
                      };
                    }}
                    onTouchEnd={(e) => {
                      const touch = e.changedTouches[0];
                      const deltaX = Math.abs(
                        touch.clientX - dragStartPos.current.x,
                      );
                      const deltaY = Math.abs(
                        touch.clientY - dragStartPos.current.y,
                      );
                      if (deltaX < 10 && deltaY < 10) {
                        openModal(tip.video_url);
                      }
                    }}
                  >
                    <Image
                      src={
                        tip.thumbnail_url ||
                        "https://via.placeholder.com/300x400?text=No+Image"
                      }
                      fallback={<Shimmer width={300} height={400} />}
                      alt={tip.title || "Podcast"}
                      NativeImgProps={{
                        className: "w-[300px] h-[auto] object-contain",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>

        {/* Mobile - Reels Grid */}
        <div className="block md:hidden relative px-4 mb-16">
          <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
            {tips.map((tip) => (
              <div key={tip.id} className="relative group flex-shrink-0">
                <div
                  className="relative rounded-xl overflow-hidden aspect-[9/16] cursor-pointer hover:scale-[1.02] transition-all duration-300 bg-gray-900 w-[200px]"
                  onClick={() => openModal(tip.video_url)}
                >
                  {/* Video Thumbnail */}
                  <Image
                    src={
                      tip.thumbnail_url ||
                      "https://via.placeholder.com/200x355/1a1a1a/5DC9DE?text=Video"
                    }
                    fallback={<Shimmer width={200} height={355} />}
                    alt={tip.title || "Reel"}
                    NativeImgProps={{
                      className: "w-full h-full object-cover",
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-[#5DC9DE]/90 rounded-full p-4 backdrop-blur-sm">
                      <svg
                        className="w-8 h-8 text-black ml-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal — same portrait immersive player as Resources stories */}
      <PortraitVideoModal
        open={isModalOpen}
        src={selectedVideo}
        onClose={closeModal}
        playerRef={modalVideoRef}
        playerId="video-player-tips"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
};

export default TipsSlider;
