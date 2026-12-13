import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axiosApi from "../../../../../conf/axios";
import { buildResourcePath } from "../../../../../utils/resourceSlug";
import searchIc from "/assets/images/artists/searchIc.svg";

const HeroSection = ({ onSearch }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = async (value) => {
    onSearch(value);
    setSearchTerm(value);
    if (value.trim().length == 0) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    try {
      const [podcastsRes, reelsRes, storiesRes, learningRes] =
        await Promise.all([
          axiosApi.get(`/allPodcasts`),
          axiosApi.get(`/allReels`),
          axiosApi.get(`/allStories`),
          axiosApi.get(`/allLearning`),
        ]);

      const allPodcasts = podcastsRes.data.data || [];
      const allReels = reelsRes.data.data || [];
      const allStories = storiesRes.data.data || [];
      const allLearning = learningRes.data.data || [];
      
      const searchLower = value.toLowerCase().trim();
      
      const filterItems = (items, type) => items.filter(item => {
        // Title match
        const titleMatch = item.title?.toLowerCase().includes(searchLower);
        
        // Artist name match
        const artistMatch = item.artist_name?.toLowerCase().includes(searchLower);
        
        // Credit name match (check if credit_name exists and is not empty)
        const creditMatch = item.credit_name && 
          item.credit_name.toLowerCase().includes(searchLower);
        
        // Keywords match - split by comma and check each keyword
        const keywordsMatch = item.keywords && 
          item.keywords.toLowerCase().split(',').some(keyword => {
            const trimmedKeyword = keyword.trim();
            // Match if search term is contained in keyword OR keyword is contained in search term
            return trimmedKeyword.includes(searchLower) || searchLower.includes(trimmedKeyword);
          });
        
        return titleMatch || artistMatch || creditMatch || keywordsMatch;
      }).map(item => ({ ...item, type }));
      
      const filteredPodcasts = filterItems(allPodcasts, 'podcast');
      const filteredReels = filterItems(allReels, 'reel');
      const filteredStories = filterItems(allStories, 'story');
      const filteredLearning = filterItems(allLearning, 'learning');

      const combinedResults = [
        ...filteredPodcasts,
        ...filteredReels,
        ...filteredStories,
        ...filteredLearning,
      ];
      
      setSearchResults(combinedResults);
      console.log('Filtered results:', combinedResults);
      setShowDropdown(true);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    }
  };

  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M+ views`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K+ views`;
    }
    return `${views}+ views`;
  };

  return (
    <div className="relative sm:min-h-[70vh] min-h-[40vh] w-full text-white p-8 pt-[100px] sm:pt-[140px] pb-0 md:pt-0 flex flex-col items-center justify-center">

      {/* relative z-20 max-w-3xl w-full   text-center space-y-6  */}
      {/* Dark overlay with gradient */}
      {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10" /> */}

      {/* Background image */}
      <div
        className="absolute inset-0 bg-[url('/assets/images/resources-tutorials-artist-stories-guides.webp')] bg-cover bg-center"
        style={{
          backgroundBlendMode: "overlay",
        }}
        aria-label="Music Learning Education"
      />

      {/* Content */}
      <div className="relative z-20 max-w-3xl w-full text-center space-y-6 mx-auto mt-8 md:mt-12 lg:mt-20 xl:mt-24 mb-[28px] lg:mb-0 ">
        {/* <div className="relative md:mt-12 z-20 max-w-3xl w-full text-center space-y-6 mx-auto"> */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-8 text-center leading-snug uppercase">
          Grow With Community
          <br />
          <span className="text-cyan-400 block sm:inline uppercase">
            Learn What Really Matters
          </span>
        </h1>

        <p className="text-gray-300 text-base sm:text-lg mt-4 max-w-3xl text-center px-4">
          Our Community doesn’t believe in keeping secrets. Access to real
          artist stories, practical tutorials, BTS moments, and industry
          knowledge all in one place.
        </p>

        {/* Search bar */}
        <div className="flex justify-center mt-8 relative" ref={dropdownRef}>
          <div className="relative flex items-center w-[510px] sm:w-[450px] md:w-[600px] max-w-none rounded-3xl p-2 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by Name or Keywords…"
              className="flex-1 px-2 sm:px-4 py-2 bg-transparent text-white placeholder-gray-300 focus:outline-none text-sm sm:text-base"
            />
            <button className="flex items-center gap-1 sm:gap-2 px-4 py-2 bg-cyan-400 hover:bg-cyan-500 rounded-full transition-colors text-gray-800 font-medium text-sm sm:text-base">
              <img
                src={searchIc}
                alt="Search Icon"
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Search Results Dropdown */}
          {/* Search Results Dropdown */}
          {showDropdown && (
            <>
              {searchResults.length > 0 ? (
                <div className="absolute top-full mt-2 w-[100%] lg:w-[600px] max-h-[400px] overflow-y-auto bg-gray-900/95 backdrop-blur-sm rounded-xl shadow-lg">
                  {searchResults.map((result) => (
                    <div
                      key={`${result.type}-${result.id}`}
                      onClick={() => {
                        const t = result.type;
                        if (
                          t === "podcast" ||
                          t === "reel" ||
                          t === "story" ||
                          t === "learning"
                        ) {
                          navigate(
                            buildResourcePath(t, result.id, result.title),
                          );
                        }
                        setShowDropdown(false);
                      }}
                      className="flex items-center gap-4 p-4 hover:bg-gray-800/50 cursor-pointer transition-colors"
                    >
                      <img
                        src={
                          result.thumbnail_url ||
                          "/assets/images/default-thumbnail.png"
                        }
                        alt={result.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-white text-left">
                          {result.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 rounded text-xs capitalize">
                            {result.type}
                          </span>
                          <span>{result.artist_name}</span>
                          <span>{formatViews(result.views)}</span>
                        </div>
                      </div>
                      <img
                        src="/assets/images/arrowRightIc.svg"
                        alt="arrowRight"
                        className="w-4 h-4 mx-2"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                searchTerm.trim() !== "" && (
                  <div className="absolute top-full mt-2 w-[100%] lg:w-[600px]">
                    {/* <div className="h-6 mt-4 text-red-500 transition-opacity duration-500">
                        No Data Found.
                      </div> */}
                  </div>
                )
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
