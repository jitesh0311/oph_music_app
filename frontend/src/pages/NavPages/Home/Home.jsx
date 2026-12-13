import React from "react";
import HeroSection from "./components/HeroSection/HeroSection";
import MobileNavbar from "./components/MobileNavbar/MobileNavbar";
import IndustryStats from "./components/IndustryStatsSection/IndustryStatsSection";
import PodcastSlider from "./components/PodcastSlider/PodcastSlider";
import BookSpot from "./components/BookSpotSection/BookSpotSection";
import WhatWeProvide from "./components/WhatWeProvideSection/WhatWeProvideSection";
import MusicTasteSection from "./components/MusicTasteSection/MusicTasteSection";
import TopPicksSection from "./components/TopPicksSection/TopPicksSection";
import StruggleEndSection from "./components/StruggleEndSection/StruggleEndSection";
import ArtistSlider from "./components/ArtistSlider/ArtistSlider";
import TipsSlider from "./components/TipsSlider/TipsSlider";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchWebsiteConfig } from "../../../slice/website_config";
import SEO from "../../../components/SEO/SEO";

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ophcommunity.com/#organization",
      name: "OPH Community",
      url: "https://ophcommunity.com/",
      description:
        "Built for artists in India. Find artists by skill, city and language, build your EPK profile and compete in online events. No commission, one-time membership.",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ophcommunity.com/#website",
      url: "https://ophcommunity.com/",
      name: "OPH Community",
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://ophcommunity.com/home#webpage",
      url: "https://ophcommunity.com/home",
      name: "OPH Community | Music Platform for Artists in India",
      description:
        "Built for artists in India. Find artists by skill, city and language, build your EPK profile and compete in online events. No commission, one-time membership.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
    },
  ],
};

function Home() {

  return (
    <div className="relative w-full overflow-hidden">
      <SEO
        title="OPH Community | Music Platform for Artists in India"
        description="Built for artists in India. Find artists by skill, city and language, build your EPK profile and compete in online events. No commission, one-time membership."
        robots="index, follow"
        canonical="https://ophcommunity.com/home"
        ogImage="https://ophcommunity.com/og/oph-community-platform-overview.jpg"
        jsonLd={HOME_SCHEMA}
      />
      <HeroSection />
      <MobileNavbar />
      <div className="lg:px-10 px-6 xl:px-16">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      <IndustryStats />
      <div className="lg:px-10 px-6 xl:px-16 mt-4 mb-4 lg:mt-0 lg:mb-0">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      <PodcastSlider />
      <div className="lg:px-10 px-6 xl:px-16 mt-4 mb-4 lg:mt-0 lg:mb-0">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      <ArtistSlider />
      <div className="lg:px-10 px-6 xl:px-16 mt-4 mb-4 lg:mt-0 lg:mb-0">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      <TipsSlider />
      <BookSpot />
      <WhatWeProvide />
      <div className="lg:px-10 px-6 xl:px-16 mt-4 mb-4 lg:mt-0 lg:mb-0">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      <TopPicksSection />
      <StruggleEndSection />
      <MusicTasteSection />
    </div>
  );
}

export default Home;
