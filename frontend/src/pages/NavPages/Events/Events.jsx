import React, { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection/HeroSection";
import PreviousEventSection from "./components/PreviousEventSection/PreviousEventSection";
import axiosApi from "../../../conf/axios";
import { ToastContainer } from "react-toastify";
import SEO from "../../../components/SEO/SEO";

const EVENTS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://ophcommunity.com/events/online-music-events#webpage",
      url: "https://ophcommunity.com/events/online-music-events",
      name: "Online Music Competitions for Artists | OPH Community",
      description:
        "Compete from where you are. Join OPH Community's online events and competitions, save on travel, and get 50% off every event as a member.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
      breadcrumb: {
        "@id": "https://ophcommunity.com/events/online-music-events#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ophcommunity.com/events/online-music-events#breadcrumb",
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
          name: "Events",
          item: "https://ophcommunity.com/events/online-music-events",
        },
      ],
    },
  ],
};

function Events() {
  console.log("Events component is rendering...");
  const [professions, setProfessions] = useState([]);
  
  const fetchProfessions = async () => {
    try {
      const response = await axiosApi.get("/get_professions");
      if (response.data.success) {
        setProfessions(response.data.data);
        console.log("Professions loaded:", response.data.data);
      }
    } catch (err) {
      console.error("Error fetching professions:", err);
    }
  };
  
  useEffect(() => {
    fetchProfessions();
  }, []);
  
  useEffect(() => {
    console.log("Events component mounted");
    console.log("Current pathname:", window.location.pathname);
    console.log("Token in localStorage:", localStorage.getItem("token"));
    
    // Add a delay to see if component unmounts
    const timer = setTimeout(() => {
      console.log("Events component still mounted after 2 seconds");
    }, 2000);
    
    return () => {
      console.log("Events component unmounting");
      clearTimeout(timer);
    };
  }, []);
  
  return (
    <div className="relative ">
      <SEO
        title="Online Music Competitions for Artists | OPH Community"
        description="Compete from where you are. Join OPH Community's online events and competitions, save on travel, and get 50% off every event as a member."
        robots="index, follow"
        canonical="https://ophcommunity.com/events/online-music-events"
        ogImage="https://ophcommunity.com/og/oph-community-online-music-events-50-percent-off.jpg"
        jsonLd={EVENTS_SCHEMA}
      />
      <HeroSection professions={professions} />
      <div className="lg:px-10 px-6 xl:px-16">
        <div className="container w-full  h-[1px] mx-auto bg-gray-400 opacity-30 relative"></div>
      </div>
      {/* <div className="container w-full h-[.5px] mx-auto bg-white opacity-30 relative"></div> */}
      <PreviousEventSection />
      <ToastContainer className="z-[100000]" />
    </div>
  );
}

export default Events;
