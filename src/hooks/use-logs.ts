// Hook personalizado que envuelve SWR. Obtiene los logs desde fetchMockLogs y expone data, error, isLoading y mutate.
import useSWR from 'swr';
import type { Log } from '../types/log';
import { fetchMockLogs } from '../mocks/logs';

export function useLogs() {
  return useSWR<Log[]>('logs', fetchMockLogs, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });
}
