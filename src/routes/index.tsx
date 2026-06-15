import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {
    // get data here
  },
});

function App() {
  return (
    <main className='page-wrap px-4 py-10 sm:py-12'>
      <section className='island-shell rounded-2xl p-6 sm:p-8'>
        <p className='island-kicker mb-2'>Welcome</p>
        <h1 className='display-title m-0 text-3xl font-bold text-[var(--sea-ink)] sm:text-4xl'>
          Hello World
        </h1>
      </section>
    </main>
  );
}
