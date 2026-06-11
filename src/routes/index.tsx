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

//? Folder Based Routing - the name of the folder is the name of the route path - the page sits in this folder
//? File Based Routing - the name of the file is the name of the path
// to change the route path, just change the file name
//? Code Based Routing
//? Route Loaders - data fetching - functions that are tied to routes and are called anytime a route path is matched
