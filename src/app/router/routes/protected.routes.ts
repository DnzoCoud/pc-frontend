import { DashboardLayout } from "@/layouts/DashboardLayout";
import { lazy } from "react";
import AuthGuard from "../guards/AuthGuard";
import type { AppRoute } from "../types/route.type";

export const protectedRoutes: AppRoute[] = [
  {
    path: "/",
    element: lazy(() => import("@/pages/ProfilePage")),
    layout: DashboardLayout,
    guard: AuthGuard,
  },
];