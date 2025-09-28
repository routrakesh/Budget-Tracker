"use client";
import React from "react";
import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

const Hero = () => {
  const { isSignedIn } = useUser();
  const router = useRouter();

  const handleGetStarted = () => {
    if (isSignedIn) {
      router.push("/dashboard");
    } else {
      router.push("/sign-in"); 
    }
  };

  return (
    <section className="bg-gray-50 flex flex-col items-center justify-center">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-prose text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Manage Your Expenses
            <span className="block text-indigo-600 mt-2">Control Your Money</span>
          </h1>

          <p className="mt-6 text-lg text-gray-700 sm:text-xl sm:leading-relaxed">
            Take control of your finances with{" "}
            <span className="font-semibold text-indigo-600">BudgetBee</span>. Track your
            expenses, set budgets, and achieve your financial goals with ease.
          </p>

          <div className="mt-8 flex justify-center gap-4 sm:mt-10">
            <button
              onClick={handleGetStarted}
              className="inline-block rounded-lg bg-indigo-600 px-6 py-3 text-lg font-medium text-white shadow-md transition-all hover:bg-indigo-700 hover:shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 w-full flex justify-center">
        <Image
          src="/Budget-Tracker.png"
          alt="Budget Tracker"
          width={1000}
          height={700}
          className="rounded-lg shadow-lg max-w-full h-auto"
        />
      </div>
    </section>
  );
};

export default Hero;
