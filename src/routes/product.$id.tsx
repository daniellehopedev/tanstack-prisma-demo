import { createFileRoute, Link } from '@tanstack/react-router';
import { getProductById } from '../utils';

export const Route = createFileRoute('/product/$id')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const { id } = params;
    const product = await getProductById({ data: { id: Number(id) } });

    return { product };
  },
});

// const productList = [
//   { id: 1, name: 'Football' },
//   { id: 2, name: 'Hat' },
//   { id: 3, name: 'Cool Shoes' },
// ];

function RouteComponent() {
  // accessing the parameter from the route
  //const { id } = Route.useParams();
  // data fetched from the loader
  const { product } = Route.useLoaderData();

  return (
    <main className='page-wrap px-4 py-10 sm:py-12'>
      <section className='island-shell rounded-2xl p-6 sm:p-8'>
        <Link to='/products' className='nav-link mb-6 inline-flex'>
          &larr; Back to products
        </Link>
        <p className='island-kicker mb-2'>Product</p>
        <h1 className='display-title m-0 mb-3 text-3xl font-bold text-[var(--sea-ink)] sm:text-4xl'>
          {product?.name}
        </h1>
        <p className='meta-text'>ID: {product?.id}</p>
      </section>
    </main>
  );
}
