// Página de listado de logs. Obtiene datos con useLogs, muestra skeleton mientras carga y banner si hay error.
import { PageHeader } from '../components/page-header';
import { LogTable } from '../components/log-table';
import { ErrorBanner } from '../components/error-banner';
import { useLogs } from '../hooks/use-logs';

export function LogList() {
  const { data: logs, error, isLoading, mutate } = useLogs();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Listado de logs"
        description="Inspecciona y filtra peticiones del sistema"
      />
      {error && (
        <ErrorBanner
          message={error instanceof Error ? error.message : 'Error al cargar los logs'}
          onRetry={() => mutate()}
        />
      )}
      <LogTable logs={logs ?? []} loading={isLoading} skeletonRows={8} />
    </div>
  );
}
