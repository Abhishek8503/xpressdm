"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { Logo } from "@/components/Logo";
import { GoogleButton } from "@/components/GoogleButton";
import { Divider } from "@/components/Divider";
import { InputField } from "@/components/InputField";
import { GradientButton } from "@/components/GradientButton";
import { ImagePanel } from "@/components/ImagePanel";

export default function SignUpPage() {
  const [agreed, setAgreed] = useState(false);

  return (
    <AuthLayout>
      {/* ── DESKTOP layout ── */}
      <div className="hidden lg:flex flex-1 items-start gap-16 px-16 py-10 max-w-6xl mx-auto w-full">
        {/* Form section */}
        <div className="flex-1 min-w-0">
          <Logo className="mb-10" />

          <h1 className="text-3xl font-normal text-[#060b13] dark:text-white mb-2 leading-tight">
            Get <span className="grad-text">Started Now</span>
          </h1>
          <p className="text-base text-[#060b13] font-normal dark:text-[#FFFFFF] mb-7">
            Enter your credentials to access your account
          </p>

          <GoogleButton label="Sign up with Google" />

          <Divider />

          <div className="flex flex-col gap-4">
            <InputField label="Full Name" type="text" placeholder="Enter your full name" />
            <InputField label="Email Address" type="email" placeholder="Your new email address" />
            <InputField label="Password" type="password" placeholder="Your new password" />
          </div>

          <label className="flex items-center gap-2.5 mt-5 mb-6 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 accent-[#BF35FF] cursor-pointer rounded"
            />
            <span className="text-sm font-normal text-[#060B13] dark:text-[#FFFFFF]">
              I agree to the Terms &amp; Privacy
            </span>
          </label>

          <GradientButton>Sign Up</GradientButton>

          <p className="mt-5 text-base text-[#060b13] dark:text-white">
            Have an account ?{" "}
            <Link href="/signin" className="grad-text font-normal text-base hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Image panel */}
        <ImagePanel />
      </div>

      {/* ── MOBILE layout ── */}
      <div className="flex lg:hidden flex-col flex-1">
        {/* Logo header */}
        <div className="flex justify-center pt-6 pb-5">
          <Logo />
        </div>

        {/* Card */}
        <div
          className="flex-1 rounded-t-[32px] grad-border px-6 pt-8 pb-6
            bg-gradient-to-br from-[#ffe8e0]/60 to-[#faf5f5]
            dark:bg-[#1A0A12] dark:from-[#1A0A12] dark:to-[#0D0608]"
        >
          <h1 className="text-2xl font-semibold text-[#060b13] dark:text-white mb-1.5 leading-tight">
            Get <span className="grad-text">Started Now</span>
          </h1>
          <p className="text-sm text-[#909090] mb-5">
            Enter your credentials to access your account
          </p>

          <GoogleButton label="Sign up with Google" />

          <Divider />

          <div className="flex flex-col gap-3.5">
            <InputField label="Full Name" type="text" placeholder="Enter your full name" />
            <InputField label="Email Address" type="email" placeholder="Your new email address" />
            <InputField label="Password" type="password" placeholder="Your new password" />
          </div>

          <label className="flex items-center gap-2.5 mt-4 mb-5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-4 h-4 accent-[#BF35FF] cursor-pointer"
            />
            <span className="text-xs text-[#060B13] dark:text-[#FFFFFF]">
              I agree to the Terms &amp; Privacy
            </span>
          </label>

          <GradientButton className="py-3.5">Sign Up</GradientButton>

          <p className="mt-4 text-sm text-[#060b13] dark:text-white">
            Have an account?{" "}
            <Link href="/signin" className="grad-text font-normal hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
