"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import Link from "next/link";

const Header = () => {
  const { isSignedIn } = useUser();

  return (
    <div className="flex items-center justify-between p-2 border-2 border-b-gray-300 shadow-md h-20">
      <img
        src="/logo.svg"
        alt="logo"
        width={180}
        height={120}
      />
      {isSignedIn ? (
        <UserButton/>
      ) : (
        // <Link href="/sign-in">
        <Button
          className="mr-5 border-indigo-600 bg-indigo-600"
          onClick={() => (window.location.href = "/sign-in")}
        >
          Get Started
        </Button>
        // </Link>
      )}
    </div>
  );
};

export default Header;
