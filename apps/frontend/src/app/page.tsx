"use client";
import HomePage from "@/features/HomePage/Home";
import { useAppSelector } from "@/lib/hooks";
import DashboardTable from "@/components/Dashboard/DashboardTable";

export default function Home() {
  const { token, isLoggedIn } = useAppSelector((state) => state.session);

  return token && isLoggedIn ? <DashboardTable /> : <HomePage />;
}
