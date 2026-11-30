"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/hooks";
import { canAccessRoute, isProtectedRoute } from "@/utils/roleBasedRoutes";
import ProtectedLayout from "./ProtectedLayout";
import PublicLayout from "./PublicLayout";

interface Props {
  children: ReactNode;
}

const AUTH_PAGES = ["/signin", "/signup", "/reset-password"];

const OuterLayout = ({ children }: Props) => {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const { token, isLoggedIn } = useAppSelector((state) => state.session);
  const role = useAppSelector((state) => state.user.role);
  const isAuthenticated = Boolean(token && isLoggedIn);
  const requiresAuthentication = isProtectedRoute(pathname);
  const shouldRedirectToSignIn = !isAuthenticated && requiresAuthentication;
  const shouldRedirectHome =
    isAuthenticated &&
    (AUTH_PAGES.includes(pathname) ||
      (requiresAuthentication && !canAccessRoute(role, pathname)));

  useEffect(() => {
    if (shouldRedirectToSignIn) {
      router.replace("/signin");
    } else if (shouldRedirectHome) {
      router.replace("/");
    }
  }, [router, shouldRedirectHome, shouldRedirectToSignIn]);

  if (shouldRedirectToSignIn || shouldRedirectHome) {
    return null;
  }

  return isAuthenticated ? (
    <ProtectedLayout>{children}</ProtectedLayout>
  ) : (
    <PublicLayout>{children}</PublicLayout>
  );
};

export default OuterLayout;
