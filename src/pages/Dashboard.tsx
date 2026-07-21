// Página de Dashboard (placeholder). Muestra el encabezado y esqueletos de tarjetas para métricas futuras.
import { PageHeader } from '../components/page-header';
import { SkeletonCard } from '../components/skeleton';

export function Dashboard() {
  return (
    <div className='space-y-6'>
      <PageHeader
        title='Dashboard'
        description='Resumen general del estado y rendimiento de tus servicios.'
      />
      <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
