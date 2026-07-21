// Navegación del sidebar. Resalta la ruta activa y acepta un callback onNavigate para cerrar el menú en mobile.
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';
import { LayoutDashboard, FileSpreadsheet } from './icons';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'LogList', href: '/logs', icon: FileSpreadsheet },
];

interface NavLinksProps {
  onNavigate?: () => void;
}

export function NavLinks({ onNavigate }: NavLinksProps) {
  const location = useLocation();

  return (
    <nav className="space-y-1">
      {navigation.map((item) => {
        const isActive = location.pathname === item.href;
        return (
          <Link
            key={item.name}
            to={item.href}
            onClick={onNavigate}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
              isActive
                ? 'bg-sky-950/40 text-brand-accent border-l-4 border-brand-accent pl-2'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
