import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import SignUpForm from "./components/SignUpForm";
import SEO from "../../../components/SEO/SEO";

const SIGNUP_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://ophcommunity.org/auth/signup#webpage",
      url: "https://ophcommunity.org/auth/signup",
      name: "Join OPH Community | Independent & Specialist Artists",
      description:
        "Choose Independent or Specialist lifetime membership. Build your EPK profile, get found across India, keep 100% of what you earn.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": "https://ophcommunity.com/#website",
      },
      publisher: {
        "@id": "https://ophcommunity.com/#organization",
      },
      breadcrumb: {
        "@id": "https://ophcommunity.org/auth/signup#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://ophcommunity.org/auth/signup#breadcrumb",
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
          name: "Join OPH Community",
          item: "https://ophcommunity.org/auth/signup",
        },
      ],
    },
  ],
};


function SignUp() {

  return (
    <div>
      <SEO
        title="Join OPH Community | Independent & Specialist Artists"
        description="Choose Independent or Specialist lifetime membership. Build your EPK profile, get found across India, keep 100% of what you earn."
        robots="index, follow"
        canonical="https://ophcommunity.org/auth/signup"
        jsonLd={SIGNUP_SCHEMA}
      />
      <SignUpForm />
    </div>
  );
}

export default SignUp;
