// Tipos compartidos para la entidad Log. Define la estructura de datos que maneja toda la app.
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type LogStatus = 'success' | 'error' | 'pending';

export interface Log {
  id: string;
  timestamp: string;
  method: HttpMethod;
  endpoint: string;
  status: LogStatus;
  statusCode: number;
  service: string;
  duration: number;
  ip: string;
  userAgent?: string;
}

export interface LogFilters {
  method: HttpMethod | 'Todos';
  service: string;
  status: LogStatus | 'Todos';
  search: string;
}
