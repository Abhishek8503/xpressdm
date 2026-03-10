"use client";

import Link from "next/link";
import { AuthLayout } from "@/components/AuthLayout";
import { Logo } from "@/components/Logo";
import { GoogleButton } from "@/components/GoogleButton";
import { Divider } from "@/components/Divider";
import { InputField } from "@/components/InputField";
import { GradientButton } from "@/components/GradientButton";
import { ImagePanel } from "@/components/ImagePanel";

export default function SignInPage() {
  return (
    <AuthLayout>
      {/* ── DESKTOP layout ── */}
      <div className="hidden lg:flex flex-1 items-start gap-16 px-16 py-10 max-w-6xl mx-auto w-full">
        {/* Form section */}
        <div className="flex-1 min-w-0">
          <Logo className="mb-10" />

          <h1 className="text-3xl font-normal text-[#060b13] dark:text-white mb-2 leading-tight">
            <span className="grad-text">Welcome </span> Back!
          </h1>
          <p className="text-base font-normal text-[#060b13] dark:text-[#FFE6E1] mb-7">
            Enter your credentials to access your account
          </p>

          <GoogleButton label="Sign in with Google" />

          <Divider />

          <div className="flex flex-col gap-4">
            <InputField label="Email Address" type="email" placeholder="Your email address" />
            <InputField label="Password" type="password" placeholder="Your password" />
          </div>

          <div className="flex justify-end mt-3 mb-6">
            <Link
              href="/forgot-password"
              className="text-sm text-[#FF5F2D] dark:text-[#B7B7B7] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <GradientButton>Sign In</GradientButton>

          <p className="mt-5 text-sm text-[#060b13] dark:text-white">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="grad-text font-medium hover:underline">
              Sign up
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
          className="flex-1 rounded-t-[32px] px-6 pt-8 pb-6 grad-border
            bg-gradient-to-br from-[#ffe8e0]/60 to-[#faf5f5]
            dark:bg-[#1A0A12] dark:from-[#1A0A12] dark:to-[#0D0608]"
        >
          <h1 className="text-2xl font-bold text-[#060b13] dark:text-white mb-1.5 leading-tight">
            <span className="grad-text"> Welcome </span> Back!
          </h1>
          <p className="text-sm text-[#909090] mb-5">
            Enter your credentials to access your account
          </p>

          <GoogleButton label="Sign in with Google" />

          <Divider />

          <div className="flex flex-col gap-3.5">
            <InputField label="Email Address" type="email" placeholder="Your email address" />
            <InputField label="Password" type="password" placeholder="Your password" />
          </div>

          <div className="flex justify-end mt-3 mb-5">
            <Link
              href="/forgot-password"
              className="text-sm text-[#FF5F2D] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <GradientButton className="py-3.5">Sign In</GradientButton>

          <p className="mt-4 text-sm text-[#060b13] dark:text-white">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="grad-text font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
