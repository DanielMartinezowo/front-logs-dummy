// Layout principal con sidebar colapsable. En mobile se oculta y se abre con el botón hamburguesa.
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { NavLinks } from './nav-links';
import { Terminal, Menu, X } from './icons';
import { cn } from '../utils/cn';

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-brand-bg text-slate-100 overflow-hidden">
      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-30 w-64 border-r border-brand-border bg-brand-sidebar flex flex-col transition-transform duration-200 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-4 sm:p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3 px-2 py-3">
              <Terminal className="h-6 w-6 text-brand-accent" />
              <span className="font-semibold text-lg tracking-wider text-white">
                LOG monitor
              </span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <NavLinks onNavigate={() => setSidebarOpen(false)} />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-brand-bg min-w-0">
        <div className="sticky top-0 z-10 bg-brand-bg/80 backdrop-blur-sm border-b border-brand-border lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-3 text-slate-400 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
