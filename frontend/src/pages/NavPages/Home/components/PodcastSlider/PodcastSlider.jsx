"use strict";
import React, { useEffect, useState, useRef, useMemo } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaPlayCircle, FaPauseCircle } from "react-icons/fa";
import axiosApi from "../../../../../conf/axios";
import { buildResourcePath } from "../../../../../utils/resourceSlug";
import PlayButton from "../../../../../../public/assets/images/play_button.png";
import { Link, useNavigate } from "react-router-dom";
import { Image, Shimmer } from "react-shimmer";
import toast from "react-hot-toast";
import CustomVideoPlayer from "../../../../../components/CustomVideoPlayer/CustomVideoPlayer";


function PodcastSlider({ searchText, title, onDataLoaded }) {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [playingIndex, setPlayingIndex] = useState(null);
  const [isPlayButtonClicked, setIsPlayButtonClicked] = useState(false);
  const videoRefs = useRef([]);
  const wasPlayingBeforeSeek = useRef(false);
  const [allPodcasts, setAllPodcasts] = useState([]);
  const hasAutoPlayed = useRef({}); // Track which videos have auto-played

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const response = await axiosApi.get("/allPodcasts");

        const sortedData = (response.data.data || []).sort(
          (a, b) => b.views - a.views,
        );

        setAllPodcasts(sortedData);

        // Notify parent whether podcasts are available
        onDataLoaded?.(sortedData.length > 0);
      } catch (err) {
        console.error("Error fetching podcasts:", err);
        // toast.error("Failed to load podcasts.");

        onDataLoaded?.(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPodcasts();
  }, []);

  const filteredPodcasts = useMemo(() => {
    if (searchText) {
      return allPodcasts.filter((podcast) =>
        podcast.title.toLowerCase().includes(searchText.toLowerCase()),
      );
    }
    return allPodcasts;
  }, [searchText, allPodcasts]);

  const formatListeners = (views) => {
    if (views === undefined || views === null) return "0 Listeners";
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M Listeners`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K Listeners`;
    }
    return `${views}+ Listeners`;
  };

  const handlePlayPauseVideo = (index) => {
    if (isDragging) return;

    setIsPlayButtonClicked(true);

    // Pause all other videos first
    videoRefs.current.forEach((videoRef, idx) => {
      if (videoRef && idx !== index) {
        if (videoRef.pause) {
          videoRef.pause();
        } else if (videoRef.videoElement && videoRef.videoElement.pause) {
          videoRef.videoElement.pause();
        }
        if (
          videoRef.videoElement &&
          videoRef.videoElement.currentTime !== undefined
        ) {
          videoRef.videoElement.currentTime = 0;
        }
        // Reset auto-play flag for other videos
        hasAutoPlayed.current[idx] = false;
      }
    });

    // Reset auto-play flag for the current video if it was already playing
    if (playingIndex === index && videoRefs.current[index]) {
      const currentVideo = videoRefs.current[index];
      if (currentVideo && !currentVideo.paused) {
        // Video is already playing, just toggle pause
        currentVideo.pause();
        setPlayingIndex(null);
        setIsPlayButtonClicked(false);
        return;
      }
    }

    setPlayingIndex(index);

    // Reset the flag after a short delay (play will be handled by ref callback)
    setTimeout(() => {
      setIsPlayButtonClicked(false);
    }, 200);
  };

  const handleVideoPlay = (index) => {
    if (!isPlayButtonClicked) {
      // Pause all other videos on the page (but not the current one)
      videoRefs.current.forEach((videoRef, idx) => {
        if (videoRef && idx !== index) {
          const video = videoRef.videoElement || videoRef;
          if (video && video.pause) {
            video.pause();
            if (video.currentTime !== undefined) {
              video.currentTime = 0;
            }
          }
        }
      });
    }
  };

  const stopAllVideos = () => {
    videoRefs.current.forEach((videoRef, idx) => {
      if (videoRef) {
        if (videoRef.pause) {
          videoRef.pause();
        } else if (videoRef.videoElement && videoRef.videoElement.pause) {
          videoRef.videoElement.pause();
        }
        // Reset auto-play flag
        hasAutoPlayed.current[idx] = false;
      }
    });
    setPlayingIndex(null);
  };

  const settings = {
    infinite: filteredPodcasts.length >= 3,
    speed: 500,
    slidesToShow: filteredPodcasts.length >= 3 ? 1 : filteredPodcasts.length,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    dots: false,
    arrows: false,
    centerMode: filteredPodcasts.length >= 3,
    centerPadding: filteredPodcasts.length >= 3 ? "15%" : "0",
    beforeChange: () => setIsDragging(true),
    afterChange: () => {
      setIsDragging(false);
      stopAllVideos();
    },
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow:
            filteredPodcasts.length >= 3 ? 1 : filteredPodcasts.length,
          centerPadding: filteredPodcasts.length >= 3 ? "12%" : "0",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow:
            filteredPodcasts.length >= 3 ? 1 : filteredPodcasts.length,
          centerPadding: filteredPodcasts.length >= 3 ? "6%" : "0",
        },
      },
    ],
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  // if (filteredPodcasts.length === 0) {
  //   return (
  //     <div className="bg-black text-white py-7 text-center">
  //       <div className="container mx-auto px-4 lg:px-16">
  //         <h2 className="text-xl lg:text-4xl font-bold uppercase mt-2">
  //           No Podcasts Found
  //         </h2>
  //         {searchText && (
  //           <p className="text-gray-400 mt-2">
  //             No content found matching "{searchText}".
  //           </p>
  //         )}
  //       </div>
  //     </div>
  //   );
  // }

  if (filteredPodcasts.length === 0) {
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
              <span className="text-6xl">🤝</span>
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
              A Community That Shares, Grows & Creates Together!
              <span className="mt-2 text-cyan"> </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              We're building a space where artists can share valuable resources,
              exchange knowledge, and learn from one another — because a
              stronger community grows together.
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

  return (
    <div className="bg-black text-white py-[16px] lg:py-7">
      <div className="container mx-auto mb-12 px-4 lg:px-16">
        {title ? (
          <h2 className="text-[#5DC9DE] text-2xl font-bold uppercase drop-shadow-[0_0_20px_white] text-center">
            {title}
          </h2>
        ) : (
          <h1 className="text-xl lg:text-4xl font-bold text-center mb-8 leading-tight uppercase mt-2">
            THE UNFILTERED MUSIC COMMUNITY
            {/* <br />
            <span className="text-[#5DC9DE]">
              Learn. Participate. Grow With Your Music Family.
            </span> */}
          </h1>
        )}
      </div>

      <div className="podcast-slider w-full px-2 sm:px-4 lg:px-16">
        {filteredPodcasts.length < 3 ? (
          <div className="flex overflow-x-auto">
            {filteredPodcasts.map((podcast, index) => (
              <div
                key={index}
                className="px-1 sm:px-2 lg:px-4 w-full flex-shrink-0"
              >
                <div className="rounded-xl overflow-hidden relative">
                  {playingIndex === index ? (
                    <CustomVideoPlayer
                      ref={(el) => {
                        videoRefs.current[index] = el;
                        // Auto-play when ref is set and component is ready (only once)
                        if (el && el.play && !hasAutoPlayed.current[index]) {
                          hasAutoPlayed.current[index] = true;
                          setTimeout(() => {
                            if (el && el.play && playingIndex === index) {
                              el.play().catch((err) => {
                                console.error("Auto-play error:", err);
                              });
                            }
                          }, 150);
                        }
                      }}
                      src={podcast.video_url}
                      poster={podcast.thumbnail_url}
                      className="w-full aspect-[16/9] rounded-xl"
                      pauseOtherVideos={true}
                      onPlay={() => {
                        // Only handle video play if not triggered by button click
                        if (!isPlayButtonClicked) {
                          handleVideoPlay(index);
                        }
                      }}
                      onPause={() => {
                        // Reset auto-play flag when paused
                        if (playingIndex !== index) {
                          hasAutoPlayed.current[index] = false;
                        }
                      }}
                    />
                  ) : (
                    <div className="relative cursor-pointer overflow-hidden">
                      <div className="w-full aspect-[16/9]">
                        <Image
                          src={podcast.thumbnail_url}
                          fallback={<Shimmer width={160} height={90} />}
                          alt={podcast.title}
                          NativeImgProps={{
                            className: "w-full h-full object-cover rounded-xl",
                          }}
                        />
                      </div>
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50"
                        onClick={() => handlePlayPauseVideo(index)}
                      >
                        <img
                          src={PlayButton}
                          className="w-[100px] sm:w-[150px]"
                          alt="Play Button"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-6 text-center">
                  <Link
                    to={buildResourcePath("podcast", podcast.id, podcast.title)}
                  >
                    <h3 className="text-xl font-semibold mb-2 hover:text-[#5DC9DE] hover:cursor-pointer">
                      {podcast.title}
                    </h3>
                  </Link>

                  {/* Meta Info */}
                  <div className="text-gray-400 text-sm sm:text-base space-y-1">
                    <div>
                      <span>{podcast.artist_name}</span>
                      <span className="mx-2">—</span>
                      <span>{podcast.duration_in_minutes || "--"} min</span>
                      <span className="mx-2">—</span>
                      <span>{formatListeners(podcast.views)}</span>
                    </div>

                    {/* Podcast Bio */}
                    {podcast.credit_name && (
                      <div className="text-gray-300 text-sm mt-1 break-words">
                        {podcast.credit_name}
                      </div>
                    )}
                  </div>

                  {/* Hashtags */}
                  {podcast.keywords && (
                    <div className="flex flex-wrap gap-2 justify-center mt-3">
                      {podcast.keywords.split(",").map((keyword, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-700 rounded text-xs break-words"
                        >
                          #{keyword.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Slider {...settings}>
            {filteredPodcasts.map((podcast, index) => (
              <div key={index} className="px-1 sm:px-2 lg:px-4 w-full">
                <div className="rounded-xl overflow-hidden relative">
                  {playingIndex === index ? (
                    <CustomVideoPlayer
                      ref={(el) => {
                        videoRefs.current[index] = el;
                        // Auto-play when ref is set and component is ready (only once)
                        if (el && el.play && !hasAutoPlayed.current[index]) {
                          hasAutoPlayed.current[index] = true;
                          setTimeout(() => {
                            if (el && el.play && playingIndex === index) {
                              el.play().catch((err) => {
                                console.error("Auto-play error:", err);
                              });
                            }
                          }, 150);
                        }
                      }}
                      src={podcast.video_url}
                      poster={podcast.thumbnail_url}
                      className="w-full aspect-[16/9] rounded-xl"
                      pauseOtherVideos={true}
                      onPlay={() => {
                        // Only handle video play if not triggered by button click
                        if (!isPlayButtonClicked) {
                          handleVideoPlay(index);
                        }
                      }}
                      onPause={() => {
                        // Reset auto-play flag when paused
                        if (playingIndex !== index) {
                          hasAutoPlayed.current[index] = false;
                        }
                      }}
                    />
                  ) : (
                    <div className="relative cursor-pointer overflow-hidden">
                      <div className="w-full aspect-[16/9]">
                        <Image
                          src={podcast.thumbnail_url}
                          fallback={<Shimmer width={160} height={90} />}
                          alt={podcast.title}
                          NativeImgProps={{
                            className: "w-full h-full object-cover rounded-xl",
                          }}
                        />
                      </div>
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50"
                        onClick={() => handlePlayPauseVideo(index)}
                      >
                        <img
                          src={PlayButton}
                          className="w-[100px] sm:w-[150px]"
                          alt="Play Button"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 sm:p-6 text-center">
                  <Link
                    to={buildResourcePath("podcast", podcast.id, podcast.title)}
                  >
                    <h3 className="text-xl font-semibold mb-2 hover:text-[#5DC9DE] hover:cursor-pointer ">
                      {podcast.title}
                    </h3>
                  </Link>
                  <div className="text-gray-400 text-sm sm:text-base">
                    <span>{podcast.artist_name}</span>
                    <span className="mx-2">—</span>
                    <span>{podcast.duration_in_minutes || "--"} min</span>
                    <span className="mx-2">—</span>
                    <span>{formatListeners(podcast.views)}</span>
                    <br />
                    <span className="text-[rgb(93,201,222)]">
                      {podcast.credit_name || ""}
                    </span>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {podcast.keywords
                        ? podcast.keywords.split(",").map((keyword, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-700 rounded text-xs"
                            >
                              #{keyword.trim()}
                            </span>
                          ))
                        : null}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        )}
        <div className="text-center mt-6 relative z-10 lg:mb-4">
          <a
            onClick={() => navigate("/resources/music-learning-education")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-[unset] bg-[#5DC9DE] text-black font-semibold text-sm min-[390px]:text-base py-3 px-8 rounded-full hover:font-bold transition delay-300 pointer-events-auto"
          >
            Explore More
          </a>
        </div>
      </div>
    </div>
  );
}

export default PodcastSlider;
