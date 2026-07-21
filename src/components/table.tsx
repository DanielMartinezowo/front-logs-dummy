// Tabla genérica tipada con Column<T>. Soporta loading (skeleton), empty state y scroll horizontal.
import { cn } from '../utils/cn';
import { Skeleton } from './skeleton';

export interface Column<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  headerClassName?: string;
  cellClassName?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  loading?: boolean;
  skeletonRows?: number;
  emptyMessage?: string;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  loading = false,
  skeletonRows = 8,
  emptyMessage = 'No hay datos disponibles',
}: TableProps<T>) {
  if (loading) {
    return (
      <div className='rounded-lg border border-slate-800 bg-brand-card overflow-hidden'>
        <div className='border-b border-slate-700 bg-slate-900/50'>
          <div className='flex px-4 py-3 gap-4'>
            {columns.map((col) => (
              <div key={col.key} className={cn('flex-1', col.headerClassName)}>
                <Skeleton className='h-3 w-16' />
              </div>
            ))}
          </div>
        </div>
        {Array.from({ length: skeletonRows }).map((_, i) => (
          <div
            key={i}
            className='flex items-center gap-4 px-4 py-3 border-b border-slate-800 last:border-0'
          >
            {columns.map((col) => (
              <div key={col.key} className={cn('flex-1', col.cellClassName)}>
                <Skeleton className='h-4 w-3/4' />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className='rounded-lg border border-slate-800 bg-brand-card p-8 text-center text-slate-500'>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className='rounded-lg border border-slate-800 bg-brand-card overflow-hidden'>
      <div className='overflow-x-auto'>
        <table className='w-full min-w-160'>
          <thead>
            <tr className='border-b border-slate-700 bg-slate-900/50'>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400 whitespace-nowrap',
                    col.headerClassName
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-800'>
            {data.map((item) => (
              <tr key={keyExtractor(item)} className='hover:bg-slate-800/30 transition-colors'>
                {columns.map((col) => (
                  <td key={col.key} className={cn('px-4 py-3 text-sm', col.cellClassName)}>
                    {col.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
