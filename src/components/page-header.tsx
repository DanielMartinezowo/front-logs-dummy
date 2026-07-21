// Encabezado reutilizable para páginas: título + descripción.
interface PageHeaderProps {
  title?: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div>
      <h1 className='text-2xl font-bold tracking-tight text-white'>{title}</h1>
      <p className='text-sm text-slate-400'>{description}</p>
    </div>
  );
}
