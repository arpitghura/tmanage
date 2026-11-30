"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/lib/hooks";

export const Navbar: React.FC = () => {
  const router = useRouter();
  const { token, isLoggedIn } = useAppSelector((state) => state.session);
  const isAuthenticated = Boolean(token && isLoggedIn);

  return (
    <header className="sticky top-0 z-50 mb-2 bg-white px-4 py-3 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link className="text-2xl font-bold" href="/">
          TManage
        </Link>
        <nav className="hidden space-x-4 md:flex">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            Home
          </Link>
          <Link href="/#features" className="text-gray-600 hover:text-gray-900">
            Features
          </Link>
          <Link
            href="/#testimonials"
            className="text-gray-600 hover:text-gray-900"
          >
            Testimonials
          </Link>
          <Link href="/#contact" className="text-gray-600 hover:text-gray-900">
            Contact
          </Link>
        </nav>
        <div className="flex items-center space-x-2">
          {isAuthenticated ? (
            <Button onClick={() => router.push("/dashboard")}>Dashboard</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => router.push("/signin")}>
                Sign in
              </Button>
              <Button onClick={() => router.push("/signup")}>Register</Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
