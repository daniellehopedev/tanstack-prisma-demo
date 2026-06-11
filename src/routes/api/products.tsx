import { createFileRoute } from '@tanstack/react-router';

// Server API Routes
export const Route = createFileRoute('/api/products')({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({ ok: true });
      },
      POST: async ({ request }) => {
        const body = await request.json();
        //call db here
        return new Response(JSON.stringify({ message: `Product added` }));
      },
    },
  },
});
