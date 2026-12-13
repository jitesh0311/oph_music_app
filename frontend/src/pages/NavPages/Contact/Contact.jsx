import React from "react";
import HeroSection from "./components/HeroSection";
import SEO from "../../../components/SEO/SEO";

const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://ophcommunity.com/contact#webpage",
      url: "https://ophcommunity.com/contact",
      name: "Contact OPH Community | Reach a Real Person",
      description:
        "Have a question, idea or problem? Message the OPH Community team or call us directly. We reply within 24 hours.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
      breadcrumb: {
        "@id": "https://ophcommunity.com/contact#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ophcommunity.com/contact#breadcrumb",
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
          name: "Contact",
          item: "https://ophcommunity.com/contact",
        },
      ],
    },
  ],
};

function Contact() {
  return (
    <div className="relative">
      <SEO
        title="Contact OPH Community | Reach a Real Person"
        description="Have a question, idea or problem? Message the OPH Community team or call us directly. We reply within 24 hours."
        robots="index, follow"
        canonical="https://ophcommunity.com/contact"
        jsonLd={CONTACT_SCHEMA}
      />
      <HeroSection />
    </div>
  );
}

export default Contact;
