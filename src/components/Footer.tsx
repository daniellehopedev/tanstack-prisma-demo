export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className='mt-16 border-t border-[var(--line)] sm:mt-20'>
      <div className='page-wrap px-4 py-8 sm:py-10'>
        <p className='m-0 text-sm text-[var(--sea-ink-soft)]'>
          &copy; {year} TanStack App
        </p>
      </div>
    </footer>
  );
}
