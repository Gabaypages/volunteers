import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/volunteers(.*)",
  "/opportunities(.*)",
  "/projects(.*)",
  "/open-roles(.*)",
  "/code-of-conduct(.*)",
  "/privacy(.*)",
  "/terms(.*)",
  "/login(.*)",
  "/sign-up(.*)",
  "/register(.*)",
  "/api/public(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
