import { type RouteConfig, index, layout , route } from "@react-router/dev/routes";

export default [
    layout("routes/GuestRoutes.tsx", [
        index("routes/pages/Login.tsx"),
        route("auth/callback","routes/GoogleCallback.tsx"),
    ]),
    layout("routes/AuthenticatedRoutes.tsx",[
        route("dashboard","routes/pages/Dashboard.tsx")
    ])
] satisfies RouteConfig;
