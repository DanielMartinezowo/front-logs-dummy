// Genera 50 logs falsos con variedad de datos y simula un delay de 1.5s en la respuesta.
import type { Log } from '../types/log';
import { delay } from '../utils/delay';

const services = ['api-gateway', 'auth-service', 'user-service', 'payment-service', 'notification-service'];

const endpoints = [
  '/api/users',
  '/api/auth/login',
  '/api/auth/refresh',
  '/api/payments/charge',
  '/api/notifications/send',
  '/api/users/profile',
  '/api/orders',
  '/api/products',
  '/api/health',
  '/api/metrics',
];

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const;

const ips = [
  '192.168.1.100',
  '10.0.0.45',
  '172.16.0.88',
  '192.168.1.200',
  '10.0.0.12',
  '203.0.113.50',
  '198.51.100.73',
];

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateLog(id: number): Log {
  const method = randomItem(methods);
  const isError = Math.random() < 0.15;
  const statusCode = isError
    ? randomItem([400, 401, 403, 404, 500, 502, 503])
    : randomItem([200, 200, 200, 200, 201, 204, 301, 304]);

  const status = statusCode >= 500 ? 'error' : statusCode >= 400 ? 'error' : 'success';

  const hours = String(randomInt(0, 23)).padStart(2, '0');
  const minutes = String(randomInt(0, 59)).padStart(2, '0');
  const seconds = String(randomInt(0, 59)).padStart(2, '0');

  return {
    id: `log-${id}`,
    timestamp: `2026-07-17T${hours}:${minutes}:${seconds}.${String(randomInt(100, 999)).padStart(3, '0')}Z`,
    method,
    endpoint: randomItem(endpoints),
    status,
    statusCode,
    service: randomItem(services),
    duration: randomInt(5, 2500),
    ip: randomItem(ips),
  };
}

const mockLogs: Log[] = Array.from({ length: 50 }, (_, i) => generateLog(i + 1));

export async function fetchMockLogs(): Promise<Log[]> {
  await delay(1500);
  return mockLogs;
}
