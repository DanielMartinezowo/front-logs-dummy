import { Outlet } from 'react-router-dom';
import { NavLinks } from './nav-links';
import { Terminal } from './icons';

export function Layout() {
  return (
    <div className='flex h-screen bg-brand-bg text-slate-100 overflow-hidden'>
      <aside className='w-64 border-r border-brand-border bg-brand-sidebar flex flex-col justify-between'>
        <div className='p-6'>
          <div className='flex items-center gap-3 px-2 py-3 mb-6'>
            <Terminal className='h-6 w-6 text-brand-accent' />
            <span className='font-semibold text-lg tracking-wider text-white'>LOG monitor</span>
          </div>
          <NavLinks />
        </div>
      </aside>
      <main className='flex-1 overflow-y-auto bg-brand-bg p-8'>
        <div className='max-w-7xl mx-auto'>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
