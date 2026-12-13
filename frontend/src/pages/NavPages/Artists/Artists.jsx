import React, { useCallback, useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import MusicPlayerProfile2 from "./components/MusicPlayerProfile2";
import ArtistSlider from "../Home/components/ArtistSlider/ArtistSlider";
import axiosApi from "../../../conf/axios";
import ArtistRankingTable from "./components/ArtistSeacch";
import SEO from "../../../components/SEO/SEO";

const DISCOVER_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://ophcommunity.com/find-your-collaborator#webpage",
      url: "https://ophcommunity.com/find-your-collaborator",
      name: "Find Musicians in India: Singers, Rappers | OPH Community",
      description:
        "Search verified music artists by skill, city and language. View their work and EPK, then contact them directly. No agents, no commission.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
      breadcrumb: {
        "@id": "https://ophcommunity.com/find-your-collaborator#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ophcommunity.com/find-your-collaborator#breadcrumb",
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
          name: "Discover",
          item: "https://ophcommunity.com/find-your-collaborator",
        },
      ],
    },
  ],
};

const SEARCH_PER_PAGE = 10;

function Artists() {
  const [artists, setArtists] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterProfession, setFilterProfession] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [professionOptions, setProfessionOptions] = useState([]);
  const [locationOptions, setLocationOptions] = useState([]);
  const [searchPage, setSearchPage] = useState(1);
  const [searchResults, setSearchResults] = useState([]);
  const [searchTotal, setSearchTotal] = useState(0);
  const [searchTotalPages, setSearchTotalPages] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);
  const [artistSliderProfileOpen, setArtistSliderProfileOpen] = useState(false);
  const [spotlightOphIds, setSpotlightOphIds] = useState([]);

  const [discoverStatus, setDiscoverStatus] = useState({
    musicProfile: null,
    artistSlider: null,
  });

  const updateDiscoverStatus = useCallback((key, hasData) => {
    setDiscoverStatus((prev) => ({
      ...prev,
      [key]: hasData,
    }));
  }, []);

  const allLoaded = Object.values(discoverStatus).every(
    (status) => status !== null,
  );

  const allEmpty =
    allLoaded &&
    Object.values(discoverStatus).every((status) => status === false);

  const handleSearchQueryChange = useCallback((q) => {
    setSearchQuery(q);
    setSearchPage(1);
  }, []);

  const handleProfessionChange = useCallback((value) => {
    setFilterProfession(value);
    setSearchPage(1);
  }, []);

  const handleLocationChange = useCallback((value) => {
    setFilterLocation(value);
    setSearchPage(1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await axiosApi.get("/artist-search-filters");
        if (cancelled) return;
        const data = res.data?.data;
        setProfessionOptions(
          Array.isArray(data?.professions) ? data.professions : [],
        );
        setLocationOptions(
          Array.isArray(data?.locations) ? data.locations : [],
        );
      } catch (err) {
        console.warn(
          "Artist filter options failed:",
          err?.response?.data ?? err,
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const hasSearchOrFilters =
    Boolean(searchQuery.trim()) ||
    Boolean(filterProfession) ||
    Boolean(filterLocation);

  useEffect(() => {
    if (!hasSearchOrFilters) {
      setSearchResults([]);
      setSearchTotal(0);
      setSearchTotalPages(0);
      setSearchLoading(false);
      return;
    }

    let cancelled = false;

    (async () => {
      setSearchLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery.trim()) {
          params.set("q", searchQuery.trim());
        }
        if (filterProfession) {
          params.set("profession", filterProfession);
        }
        if (filterLocation) {
          params.set("location", filterLocation);
        }
        params.set("page", String(searchPage));
        params.set("per_page", String(SEARCH_PER_PAGE));

        const res = await axiosApi.get(
          `/get-top-searched-artist?${params.toString()}`,
        );
        if (cancelled) return;
        const body = res.data;
        const tp = Number(body.totalPages) || 0;
        const list = body.data;
        setSearchResults(Array.isArray(list) ? list : []);
        setSearchTotal(Number(body.total) || 0);
        setSearchTotalPages(tp);
        if (tp > 0 && searchPage > tp) {
          setSearchPage(tp);
        }
      } catch (err) {
        console.error("Artist search failed:", err?.response?.data ?? err);
        if (!cancelled) {
          setSearchResults([]);
          setSearchTotal(0);
          setSearchTotalPages(0);
        }
      } finally {
        if (!cancelled) setSearchLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    searchQuery,
    searchPage,
    filterProfession,
    filterLocation,
    hasSearchOrFilters,
  ]);

  // const fetchAllArtists = async () => {
  //   setIsLoading(true);
  //   try {
  //     const response = await axiosApi.get("/artists/search");
  //     setArtists(response.data.data);
  //   } catch (err) {
  //     setError("Failed to fetch Artists");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchAllArtists();
  // }, []);

  // const formatListeners = (number) => {
  //   const parsed = Number(number);
  //   return isNaN(parsed) ? "0" : parsed.toLocaleString();
  // };

  return (
    <>
      <SEO
        title="Find Musicians in India: Singers, Rappers | OPH Community"
        description="Search verified music artists by skill, city and language. View their work and EPK, then contact them directly. No agents, no commission."
        robots={
          searchQuery || filterProfession || filterLocation
            ? "noindex, follow"
            : "index, follow"
        }
        canonical="https://ophcommunity.com/find-your-collaborator"
        ogImage="https://ophcommunity.com/og/discover-find-artists-by-skill-location.jpg"
        jsonLd={DISCOVER_SCHEMA}
      />

      {isLoading && (
        <div className="text-center h-[90vh] w-full py-32">
          <div className="animate-spin rounded-full w-12 h-12 border-b-2 border-[#5DC9DE] mx-auto" />
          <p className="mt-2 text-[#5DC9DE]">
            🎶 "Tuning the strings... your music is on its way!" 🎵
          </p>
        </div>
      )}

      {error && (
        <div className="text-center flex flex-col justify-center items-center h-[80vh] w-full">
          <h1 className="text-3xl text-red-500">{error}</h1>
        </div>
      )}

      {!isLoading && !error && (
        <div>
          <HeroSection
            onSearchQueryChange={handleSearchQueryChange}
            profession={filterProfession}
            location={filterLocation}
            professionOptions={professionOptions}
            locationOptions={locationOptions}
            onProfessionChange={handleProfessionChange}
            onLocationChange={handleLocationChange}
          />

          {hasSearchOrFilters && (
            <ArtistRankingTable
              title="Search Results"
              data={searchResults}
              loading={searchLoading}
              page={searchPage}
              totalPages={searchTotalPages}
              total={searchTotal}
              perPage={SEARCH_PER_PAGE}
              onPageChange={setSearchPage}
            />
          )}

          {allEmpty ? (
            <div className="relative flex min-h-[100vh] items-center justify-center overflow-hidden bg-black px-5 py-16">
              {/* Background glow */}
              <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#6F4FA0]/20 blur-[120px]" />
              <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#5DC9DE]/15 blur-[120px]" />

              {/* Main card */}
              <div className="relative w-full max-w-3xl text-center sm:px-12">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#5DC9DE]/10" />
                <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-[#6F4FA0]/20" />

                <div className="relative z-10">
                  <div className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-[#5DC9DE]/30 bg-[#5DC9DE]/10 shadow-[0_0_50px_rgba(93,201,222,0.15)]">
                    <span className="text-6xl">🤝</span>
                  </div>

                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#5DC9DE]/30 bg-[#5DC9DE]/10 px-5 py-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#5DC9DE]" />
                    <span className="text-xs font-bold uppercase tracking-[3px] text-[#5DC9DE]">
                      Coming Soon
                    </span>
                  </div>

                  <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">
                    A Community That Shares, Grows & Creates Together!
                    <span className="mt-2 text-cyan"> </span>
                  </h1>

                  <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                    We're building a space where artists can share valuable
                    resources, exchange knowledge, and learn from one another —
                    because a stronger community grows together.
                  </p>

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
          ) : (
            <>
              {!artistSliderProfileOpen && (
                <>
                  <div className="lg:px-10 px-6 xl:px-16">
                    <div className="container w-full h-[1px] mx-auto bg-gray-400 opacity-30 relative" />
                  </div>

                  <MusicPlayerProfile2
                    spotlightArtistLimit={10}
                    onSpotlightOphOrder={setSpotlightOphIds}
                    onDataLoaded={(hasData) =>
                      updateDiscoverStatus("musicProfile", hasData)
                    }
                  />

                  <div className="lg:px-10 px-6 xl:px-16">
                    <div className="container w-full h-[1px] mx-auto bg-gray-400 opacity-30 relative" />
                  </div>
                </>
              )}

              {artistSliderProfileOpen && (
                <div className="lg:px-10 px-6 xl:px-16">
                  <div className="container w-full h-[1px] mx-auto bg-gray-400 opacity-30 relative" />
                </div>
              )}

              <ArtistSlider
                onListedProfileOpenChange={setArtistSliderProfileOpen}
                excludeOphIds={spotlightOphIds}
                onDataLoaded={(hasData) =>
                  updateDiscoverStatus("artistSlider", hasData)
                }
              />
            </>
          )}
        </div>
      )}
    </>
  );
}

export default Artists;
