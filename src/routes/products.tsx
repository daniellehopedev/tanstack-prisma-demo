import { createFileRoute, Link } from '@tanstack/react-router';
import { getProducts } from '../utils';

export const Route = createFileRoute('/products')({
  component: RouteComponent,
  loader: async () => {
    const products = await getProducts();
    return { products };
  },
});

function RouteComponent() {
  const { products } = Route.useLoaderData();

  return (
    <main className='page-wrap px-4 py-10 sm:py-12'>
      <section className='island-shell rounded-2xl p-6 sm:p-8'>
        <p className='island-kicker mb-2'>Catalog</p>
        <h1 className='display-title m-0 mb-6 text-3xl font-bold text-[var(--sea-ink)] sm:text-4xl'>
          Products
        </h1>
        <ul className='content-list'>
          {products.map((product) => (
            <li key={product.id}>
              <Link
                to='/product/$id'
                params={{ id: product.id.toString() }}
                className='list-link'
              >
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
//? to add links between pages, use the Link component with the to property
// Link is from TanStack Router
