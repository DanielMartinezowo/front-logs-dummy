// Configuración de columnas para mostrar Logs en la tabla genérica. Colores por método HTTP y status.
import type { Log, HttpMethod, LogStatus } from '../types/log';
import { cn } from '../utils/cn';
import { Table, type Column } from './table';

const methodColors: Record<HttpMethod, string> = {
  GET: 'text-green-400',
  POST: 'text-blue-400',
  PUT: 'text-yellow-400',
  PATCH: 'text-orange-400',
  DELETE: 'text-red-400',
};

const statusColors: Record<LogStatus, string> = {
  success: 'text-green-400',
  error: 'text-red-400',
  pending: 'text-yellow-400',
};

const columns: Column<Log>[] = [
  {
    key: 'timestamp',
    header: 'Hora',
    cellClassName: 'whitespace-nowrap font-mono',
    render: (log) => log.timestamp.split('T')[1].replace('Z', ''),
  },
  {
    key: 'method',
    header: 'Método',
    cellClassName: 'whitespace-nowrap',
    render: (log) => (
      <span className={cn('font-semibold', methodColors[log.method])}>{log.method}</span>
    ),
  },
  {
    key: 'endpoint',
    header: 'Endpoint',
    cellClassName: 'font-mono text-slate-300 min-w-[160px]',
    render: (log) => log.endpoint,
  },
  {
    key: 'statusCode',
    header: 'Status',
    cellClassName: 'whitespace-nowrap',
    render: (log) => (
      <span className={cn('font-semibold', statusColors[log.status])}>{log.statusCode}</span>
    ),
  },
  {
    key: 'service',
    header: 'Servicio',
    cellClassName: 'whitespace-nowrap hidden md:table-cell',
    headerClassName: 'hidden md:table-cell',
    render: (log) => (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300">
        {log.service}
      </span>
    ),
  },
  {
    key: 'duration',
    header: 'Duración',
    cellClassName: 'whitespace-nowrap text-right hidden md:table-cell',
    headerClassName: 'text-right hidden md:table-cell',
    render: (log) => {
      const color =
        log.duration > 1000
          ? 'text-red-400'
          : log.duration > 500
            ? 'text-yellow-400'
            : 'text-slate-400';
      return <span className={cn('font-mono', color)}>{log.duration}ms</span>;
    },
  },
  {
    key: 'ip',
    header: 'IP',
    cellClassName: 'whitespace-nowrap font-mono text-slate-500 hidden lg:table-cell',
    headerClassName: 'hidden lg:table-cell',
    render: (log) => log.ip,
  },
];

interface LogTableProps {
  logs: Log[];
  loading?: boolean;
  skeletonRows?: number;
}

export function LogTable({ logs, loading, skeletonRows }: LogTableProps) {
  return (
    <Table<Log>
      columns={columns}
      data={logs}
      keyExtractor={(log) => log.id}
      loading={loading}
      skeletonRows={skeletonRows}
    />
  );
}
