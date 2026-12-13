import React, { useCallback, useState } from "react";
import ReelsSlider from "./components/ReelsSlider/ReelsSlider";
import HeroSection from "./components/HeroSection/HeroSection";
import PodcastSlider from "../Home/components/PodcastSlider/PodcastSlider";
import SuccessSlider from "./components/SuccessStorySlider/SuccessSlider";
import SEO from "../../../components/SEO/SEO";

const RESOURCES_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://ophcommunity.com/resources/music-learning-education#webpage",
      url: "https://ophcommunity.com/resources/music-learning-education",
      name: "Resources for Independent Musicians in India | OPH Community",
      description:
        "Real artist stories, practical tutorials, behind-the-scenes moments and industry knowledge for independent music artists in India. Learn and grow.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
      breadcrumb: {
        "@id": "https://ophcommunity.com/resources/music-learning-education#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ophcommunity.com/resources/music-learning-education#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://ophcommunity.com/home",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resources",
          item: "https://ophcommunity.com/resources/music-learning-education",
        },
      ],
    },
  ],
};
import ComingSoon from "../../../components/ComingSoon/ComingSoon";

function Resources() {
  const [searchText, setSearchText] = useState("");

  // null = API still loading
  // true = data available
  // false = no data
  const [resourceStatus, setResourceStatus] = useState({
    podcasts: null,
    reels: null,
    successStories: null,
  });

  const updateResourceStatus = useCallback((key, hasData) => {
    setResourceStatus((prev) => ({
      ...prev,
      [key]: hasData,
    }));
  }, []);

  const allLoaded = Object.values(resourceStatus).every(
    (status) => status !== null,
  );

  const allEmpty =
    allLoaded &&
    Object.values(resourceStatus).every((status) => status === false);

  return (
    <div>
      <SEO
        title="Resources for Independent Musicians in India | OPH Community"
        description="Real artist stories, practical tutorials, behind-the-scenes moments and industry knowledge for independent music artists in India. Learn and grow."
        robots="index, follow"
        canonical="https://ophcommunity.com/resources/music-learning-education"
        ogImage="https://ophcommunity.com/og/resources-tutorials-artist-stories-guides.jpg"
        jsonLd={RESOURCES_SCHEMA}
      />

      {allEmpty ? (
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
                <span className="text-6xl">👤</span>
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
                One Profile. Your Complete Music Identity.
                <span className="mt-2 text-cyan"> </span>
              </h1>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                Your work deserves a place where people can find it — and where
                you can find each other.
              </p>

              {/* Bottom section */}
              <div className="mt-10 flex flex-col items-center justify-center gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold tracking-wider text-gray-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#5DC9DE]" />
                  🔍 Search  •  👤 Find  •  💬 Connect  •  🤝 Work
                </div>

                <div className="mt-3 h-1.5 w-40 overflow-hidden rounded-full bg-gray-700">
                  <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-[#5DC9DE] to-[#6F4FA0]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <HeroSection onSearch={setSearchText} />

          <PodcastSlider
            searchText={searchText}
            onDataLoaded={(hasData) =>
              updateResourceStatus("podcasts", hasData)
            }
          />

          <ReelsSlider
            searchText={searchText}
            onDataLoaded={(hasData) => updateResourceStatus("reels", hasData)}
          />

          <SuccessSlider
            searchText={searchText}
            onDataLoaded={(hasData) =>
              updateResourceStatus("successStories", hasData)
            }
          />
        </>
      )}
    </div>
  );
}

export default Resources;
