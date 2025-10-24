/**
 * Clerk Authentication Middleware for Vercel Docs
 * 
 * Satellite domain configuration - shares sessions with algochains.io
 */

import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  // This is a satellite domain
  isSatellite: true,
  
  // Domain of the primary application
  domain: 'algochains.io',
  
  // Point to main app for sign-in
  signInUrl: 'https://algochains.io/sign-in',
  
  // Public routes (none - all docs require auth)
  publicRoutes: [],
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
