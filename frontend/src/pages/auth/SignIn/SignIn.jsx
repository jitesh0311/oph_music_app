import React, { useEffect, useState } from "react";
import SignInForm from "./components/SignInForm/SignInForm";
import SEO from "../../../components/SEO/SEO";

function SignIn() {
  return (
    <div>
      <SEO
        title="Log In | OPH Community"
        description="Log in to your OPH Community account to access your EPK profile and events. New here? Join as an Independent or Specialist artist."
        robots="noindex, follow"
      />
      <SignInForm />
    </div>
  );
}

export default SignIn;
