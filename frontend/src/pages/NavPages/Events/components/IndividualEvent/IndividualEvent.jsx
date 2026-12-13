import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useParams, useNavigate } from "react-router-dom";
import axiosApi from "../../../../../conf/axios";
import { Bounce, toast, ToastContainer } from "react-toastify";
import SEO from "../../../../../components/SEO/SEO";
import {
  isRegistrationOpenByDateTime,
  isRegistrationNotStartedYetByDateTime,
  formatRegistrationStartDate,
  formatRegistrationEndDate,
} from "../../../../../utils/date";

import FilterSelect from "../../../../../components/FilterSelect/FilterSelect";

// Accept either Instagram username or full profile URL (same as HeroSection RegistrationModal)
const instagramUsernameRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._]{0,29})$/;
const instagramUrlRegex =
  /^https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?(?:\?[^#\s]*)?$/;

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhoneNumber = (phone) => /^\d{10}$/.test(phone);

// Extracted to prevent re-mount on parent re-renders
function EventRegistrationModal({
  singleEvent,
  professions,
  eventId,
  onClose,
  onSuccess,
}) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    instagram_handle: "",
    phone: "",
    profession_id: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isRegistrationOpen = () => isRegistrationOpenByDateTime(singleEvent);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const isValidInstagram =
      instagramUsernameRegex.test(formData.instagram_handle?.trim()) ||
      instagramUrlRegex.test(formData.instagram_handle?.trim());
    if (!isValidInstagram) {
      toast.error(
        "Invalid Instagram! Please enter a valid Instagram username or profile link.",
        {
          position: "top-right",
          autoClose: 4000,
          theme: "dark",
          transition: Bounce,
        },
      );
      return;
    }
    if (!isValidEmail(formData.email)) {
      toast.error("Invalid Email Address!", {
        position: "top-right",
        theme: "dark",
      });
      return;
    }
    if (!isValidPhoneNumber(formData.phone)) {
      toast.error("Invalid Phone Number! Must be 10 digits.", {
        position: "top-right",
        theme: "dark",
      });
      return;
    }
    if (!isRegistrationOpen()) {
      toast.error("Registration is closed for this event.", {
        position: "top-right",
        theme: "dark",
      });
      return;
    }

    toast.success("Proceeding to payment...", {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
      transition: Bounce,
    });
    onClose();
    onSuccess({
      amount: singleEvent.fees,
      returnPath: `/events/${singleEvent.id}`,
      heading: "Event Registration Fee",
      planIds: [singleEvent.payment_plan_id].filter(Boolean),
      event_id: eventId,
      from: "Event Registration",
      OPH_ID: `${formData.first_name} ${formData.last_name}`.trim(),
      outside_user: true,
      booking_details: {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone,
        instagram_handle: formData.instagram_handle,
        profession_id: formData.profession_id,
      },
    });
  };

  const modalContent = (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="relative bg-gray-800 rounded-lg w-[90%] sm:w-full sm:max-w-md max-h-[85vh] overflow-y-auto mx-auto">
        <form onSubmit={handleSubmit} className="space-y-3 p-5">
          <div className="flex justify-between items-center">
            <h2 className="text-sm sm:text-xl font-bold text-white">
              Register for Event
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              name="first_name"
              placeholder="First Name*"
              required
              className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white"
              value={formData.first_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name*"
              required
              className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="Email Address*"
            required
            className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="instagram_handle"
            placeholder="username or https://instagram.com/username"
            required
            className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white"
            value={formData.instagram_handle}
            onChange={handleChange}
          />
          <div className="flex gap-2">
            <select className="w-16 px-2 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white appearance-none text-center">
              <option value="+91">+91</option>
            </select>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number*"
              required
              className="flex-1 px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="relative w-full">
            <FilterSelect
              value={formData.profession_id || ""}
              placeholder="Select profession"
              ariaLabel="Profession"
              options={professions.map((profession) => ({
                value: profession.id,
                label: profession.name
              }))}
              onChange={(value) => setFormData((prev) => ({ ...prev, profession_id: professions.find((p) => p.id === value)?.name || "" }))}
            />
            {/* <select
              name="profession_id"
              required
              className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md bg-[#2d3748] text-white appearance-none pr-8"
              value={formData.profession_id || ""}
              onChange={handleChange}
            >
              <option value="">Select profession</option>
              {professions?.map((profession, ind) => (
                <option key={profession.id ?? ind} value={profession.id}>
                  {profession.name}
                </option>
              ))}
            </select> */}
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          {isRegistrationOpen() ? (
            <button
              type="submit"
              className="w-full bg-cyan-400 hover:bg-cyan-500 text-black font-medium py-2 text-sm px-4 rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          ) : (
            <button
              type="submit"
              disabled
              className="w-full bg-cyan-400 text-black font-medium py-2 text-sm px-4 rounded-md opacity-50 cursor-not-allowed"
            >
              Registration Expired
            </button>
          )}
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

const IndividualEvent = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [singleEvent, setSingleEvent] = useState(null);
  const [timers, setTimers] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [professions, setProfessions] = useState([]);
  const [isEventInFuture, setIsEventInFuture] = useState(false);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  const fetchSingleEvent = async () => {
    setLoading(true);
    try {
      const response = await axiosApi.get(`/event/${id}`);
      const raw = response?.data?.data ?? response?.data ?? null;
      if (!raw) {
        throw new Error("Invalid event response");
      }

      const mapped = {
        id: raw.id ?? raw.event_id ?? id,
        name: raw.name ?? raw.title ?? raw.EventName ?? "Untitled Event",
        event_date_time:
          raw.event_date_time ??
          raw.dateTime ??
          raw.eventDateTime ??
          raw.event_date ??
          null,
        location: raw.location ?? raw.venue ?? "",
        short_desc:
          raw.short_desc ?? raw.description ?? raw.desc ?? raw.summary ?? "",
        long_desc:
          raw.long_desc ??
          raw.long_desciption ??
          raw.long_description ??
          raw.description_long ??
          "",
        hashtags: raw.hashtags ?? [],
        fees:
          raw.fees ?? raw.registrationFee_normal ?? raw.registration_fee ?? 0,
        registrationStart:
          raw.registrationStart ??
          raw.regn_start ??
          raw.registration_start ??
          raw.regnStart ??
          null,
        registrationEnd:
          raw.registrationEnd ??
          raw.regn_end ??
          raw.registration_end ??
          raw.regnEnd ??
          null,
        regn_start:
          raw.registrationStart ??
          raw.regn_start ??
          raw.registration_start ??
          raw.regnStart ??
          null,
        regn_end:
          raw.registrationEnd ??
          raw.regn_end ??
          raw.registration_end ??
          raw.regnEnd ??
          null,
        reward_amount: raw.reward_amount ?? raw.winnerReward ?? raw.reward ?? 0,
        thumbnail_url: raw.thumbnail_url ?? raw.image ?? raw.thumbnail ?? "",
        total_bookings:
          raw.participant_count ??
          raw.total_bookings ??
          raw.participants ??
          raw.booking_count ??
          0,
        status: raw.status ?? raw.state ?? "upcoming",
        payment_plan_id: raw.payment_plan_id ?? null,
      };

      setSingleEvent(mapped);
    } catch (err) {
      console.error("Failed to fetch event:", err);
      toast.error("Failed to load event. Try refreshing.", {
        position: "top-right",
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchProfessions = async () => {
    try {
      const response = await axiosApi.get("/get_professions");
      const data = response?.data?.data ?? response?.data ?? [];
      setProfessions(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch professions:", err);
    }
  };

  useEffect(() => {
    fetchSingleEvent();
    fetchProfessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (!singleEvent?.event_date_time) return;

    let mounted = true;
    const updateTimers = () => {
      if (!mounted) return;
      const now = new Date();
      const eventDate = new Date(singleEvent.event_date_time);
      const timeDiff = eventDate - now;
      if (timeDiff <= 0) {
        setTimers({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsEventInFuture(false);
        return;
      }
      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((timeDiff / (1000 * 60)) % 60);
      const seconds = Math.floor((timeDiff / 1000) % 60);
      setTimers({ days, hours, minutes, seconds });
      setIsEventInFuture(eventDate > now);
    };

    updateTimers();
    const interval = setInterval(updateTimers, 1000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [singleEvent]);

  const dateFormat = (date) => {
    if (!date) return "-";
    const eventDate = new Date(date);
    return eventDate.toLocaleString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
  };

  return (
    <>
      <SEO
        title={
          singleEvent?.name
            ? `${singleEvent.name} | OPH Community Events`
            : "Online Music Competitions for Artists | OPH Community"
        }
        description={
          singleEvent?.short_desc ||
          "Join OPH Community's online events and competitions, save on travel, and get 50% off every event as a member."
        }
        robots="index, follow"
        canonical={`https://ophcommunity.com/events/${id}`}
        ogImage={
          singleEvent?.thumbnail_url ||
          "https://ophcommunity.com/og/oph-community-online-music-events-50-percent-off.jpg"
        }
      />
      {loading && (
        <div className="text-center h-[90vh] w-full py-32">
          <div className="animate-spin rounded-full w-12 h-12 border-b-2 border-[#5DC9DE] mx-auto"></div>
          <p className="mt-2 text-[#5DC9DE]">
            🎵 "Hold tight! The beats are warming up..." 🎧
          </p>
        </div>
      )}

      {!loading && singleEvent && (
        <div className="relative px-4 md:px-10 xl:px-16 text-white h-auto min-h-screen overflow-hidden bg-black">
          {/* Background Image Container with Soft Translucent Gradient Overlay */}
          {/* Background Image Container */}
          <div
            className="absolute inset-0 h-screen"
            style={{
              background: `linear-gradient(to bottom, 
      rgba(0, 0, 0, 0.2) 0%, 
      rgba(0, 0, 0, 0.5) 60%, 
      rgba(0, 0, 0, 0.85) 100%), 
      url(${singleEvent.thumbnail_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }}
          />

          {/* Solid Black Bottom Wrapper */}
          {/* <div className="absolute inset-0 bg-black" style={{ top: "80vh" }} /> */}

          {/* Main Content */}
          <div className="relative z-10 container mx-auto my-10 pt-[200px] sm:pt-[400px]">
            {/* Timer & Chance to win */}
            <div className="flex sm:flex-row flex-col gap-4 mb-6">
              {/* Glassmorphism Timer Box */}
              <div className="flex gap-3 sm:gap-4">
                {[
                  { val: timers.days, label: "Days" },
                  { val: timers.hours, label: "Hours" },
                  { val: timers.minutes, label: "Minute" },
                  { val: timers.seconds, label: "Second" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="
                      flex-1 p-3 sm:p-4 text-center rounded-2xl sm:rounded-lg
                      bg-white/10 border border-white/20 backdrop-blur-md
                      shadow-lg text-white
                    "
                  >
                    <div className="text-2xl sm:text-3xl font-bold">
                      {item.val}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-200">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Prize Amount Card */}
              <div
                className="
                  sm:ml-auto w-full lg:w-auto p-4 sm:p-6
                  flex items-center justify-between sm:justify-start
                  bg-white/10 border border-white/20 backdrop-blur-md
                  rounded-2xl sm:rounded-lg shadow-lg
                "
              >
                <span className="text-sm text-gray-200 uppercase font-bold tracking-wider">
                  CHANCE TO WIN
                </span>
                <span className="text-2xl ms-4 font-black text-[#2DDA89]">
                  ₹{singleEvent.reward_amount ?? "0"}
                </span>
              </div>
            </div>

            {/* Clean Hashtags List */}
            <div className="flex gap-2 mb-4 flex-wrap">
              {(Array.isArray(singleEvent.hashtags)
                ? singleEvent.hashtags
                : typeof singleEvent.hashtags === "string"
                  ? singleEvent.hashtags.replace(/[\[\]"]/g, "").split(/[\s,]+/)
                  : []
              )
                .filter(Boolean)
                .map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs text-[#5DC9DE] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-sm"
                  >
                    {tag.startsWith("#") ? tag : `#${tag}`}
                  </span>
                ))}
            </div>

            {/* Title and Description */}
            <h1 className="text-4xl font-bold mb-4 uppercase">
              {singleEvent.name}
            </h1>
            <p className="text-gray-300 mb-6 max-w-3xl">
              {singleEvent.short_desc}
            </p>

            {/* Event Details */}
            <div className="space-y-4 mb-8">
              <div className="text-amber-400">
                Registration:{" "}
                <span className="text-amber-400">
                  {formatRegistrationStartDate(
                    singleEvent.registrationStart || singleEvent.regn_start,
                  )}{" "}
                  to{" "}
                  {formatRegistrationEndDate(
                    singleEvent.registrationEnd || singleEvent.regn_end,
                  )}
                </span>
              </div>
              <div className="text-gray-300">
                Participated Users:{" "}
                <span className="text-[#5DC9DE]">
                  {singleEvent.total_bookings}
                </span>
              </div>
              <div className="text-emerald-400">
                {dateFormat(singleEvent.event_date_time)} -{" "}
                {singleEvent.location}
              </div>
            </div>

            {/* Additional Description */}
            <div className="space-y-4 text-gray-300 mb-8 max-w-4xl">
              {singleEvent.long_desc}
            </div>

            {/* Registration */}
            <div className="flex items-center gap-8">
              <div>
                <div className="text-white-400">Registration Fees</div>
                <div className="text-3xl font-bold text-[#5DC9DE]">
                  ₹{singleEvent.fees}
                </div>
              </div>
              {isRegistrationOpenByDateTime(singleEvent) && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#5DC9DE] text-black text-sm lg:text-2xl px-6 py-3 rounded-full font-semibold drop-shadow-[0_0_15px_rgba(34,211,238,1)]"
                >
                  Book Your Spot Now
                </button>
              )}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/95" />

          {/* Modal and Toast */}
          <ToastContainer className="z-[100000]" />
          {isModalOpen && (
            <EventRegistrationModal
              singleEvent={singleEvent}
              professions={professions}
              eventId={id}
              onClose={() => setIsModalOpen(false)}
              onSuccess={(state) => navigate("/auth/payment", { state })}
            />
          )}
        </div>
      )}
    </>
  );
};

export default IndividualEvent;
