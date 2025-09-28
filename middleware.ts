// import { clerkMiddleware } from '@clerk/nextjs/server';

// export default clerkMiddleware({
//     publicRoutes: ['/']
// });


// export const config = {
//   matcher: [
//     // Skip Next.js internals and all static files, unless found in search params
//     '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
//     // Always run for API routes
//     '/(api|trpc)(.*)',
//   ],
// };

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Define public routes: landing page and auth pages
const isPublicRoute = createRouteMatcher([
  '/',           // landing page
  '/sign-in(.*)',
  '/sign-up(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    // Non-public pages → require authentication
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals & static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Protect API routes
    '/(api|trpc)(.*)',
  ],
};

