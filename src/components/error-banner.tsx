// Banner de error reutilizable con mensaje y botón opcional para reintentar.
import { AlertCircle, RefreshCw } from './icons';
import { cn } from '../utils/cn';

interface ErrorBannerProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorBanner({
  message = 'Ocurrió un error al cargar los datos.',
  onRetry,
  className,
}: ErrorBannerProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-red-900/50 bg-red-950/20 p-4 sm:p-6',
        className
      )}
    >
      <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
        <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-red-300">Error</p>
          <p className="text-sm text-red-400/80 mt-1">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-red-900/50 text-red-300 hover:bg-red-950/40 transition-colors shrink-0 self-end sm:self-auto"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
