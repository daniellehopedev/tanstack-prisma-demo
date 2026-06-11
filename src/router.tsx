import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  });

  return router;
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

//? entry point to the router
// dictates the behavior behind the router
// an instance of the createTanStackRouter method
// Route Tree -> routeTree.gen.ts
// -> has all of the information about the routes in the application
// --> automatically generated and is updated; each time a new page or route is added, this file gets updated.
// ---> route instances that make up the route paths
// --> exported to the routeTree instance and passed to the router
