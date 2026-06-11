import { Link } from '@tanstack/react-router';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className='sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-lg'>
      <div className='page-wrap flex items-center justify-between gap-4 px-4 py-3'>
        <Link
          to='/'
          className='display-title text-xl font-bold text-[var(--sea-ink)] no-underline sm:text-2xl'
        >
          Logo
        </Link>

        <nav className='flex flex-wrap items-center justify-end gap-1 sm:gap-2'>
          <Link to='/products' className='nav-link'>
            Products
          </Link>
          <Link to='/about' className='nav-link'>
            About
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

//? Dynamic Route Paths - 'product.$id.tsx'
