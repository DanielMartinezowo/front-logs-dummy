import { PageHeader } from '../components/page-header';
import { SkeletonCard } from '../components/skeleton';

export function Dashboard() {
  return (
    <div className='space-y-6'>
      <PageHeader
        title='Dashboard'
        description='Resumen general del estado y rendimiento de tus servicios.'
      />
      <div className='grid gap-4 md:grid-cols-3'>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
