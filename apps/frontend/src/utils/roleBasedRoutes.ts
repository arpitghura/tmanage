export const roleBasedRoutes = {
  admin: [
    "/",
    "/dashboard",
    "/team",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  manager: [
    "/",
    "/dashboard",
    "/team",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  user: [
    "/",
    "/dashboard",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  "org-head": [
    "/",
    "/dashboard",
    "/team",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  "team-lead": [
    "/",
    "/dashboard",
    "/team",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  moderator: [
    "/",
    "/dashboard",
    "/team",
    "/tasks",
    "/tasks/create",
    "/tasks/[id]",
    "/unauthorized",
  ],
  member: [
    "/",
    "/dashboard",
    "/tasks",
    "/tasks/[id]",
    "/unauthorized",
  ],
} as const;

export type UserRole = keyof typeof roleBasedRoutes;

const matchesRoute = (route: string, pathname: string) => {
  const pattern = route
    .split("/")
    .map((segment) =>
      /^\[.+\]$/.test(segment)
        ? "[^/]+"
        : segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    )
    .join("/");

  return new RegExp(`^${pattern}/?$`).test(pathname);
};

export const canAccessRoute = (role: string | undefined, pathname: string) => {
  if (!role || !Object.prototype.hasOwnProperty.call(roleBasedRoutes, role)) {
    return false;
  }

  const routes = roleBasedRoutes[role as UserRole] as readonly string[];
  return routes.some((route) => matchesRoute(route, pathname));
};

export const isProtectedRoute = (pathname: string) =>
  Object.values(roleBasedRoutes)
    .flat()
    .some((route) => route !== "/" && matchesRoute(route, pathname));
