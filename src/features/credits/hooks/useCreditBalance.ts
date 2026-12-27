import { useQuery } from '@tanstack/react-query';
import { getCreditBalance } from '@/api/endpoints/credits.api';
import { useAuth } from '@/features/auth/providers/AuthProvider';
import { CREDIT_QUERY_KEYS } from '../constants/credit.constants';

export function useCreditBalance() {
  const auth = useAuth();
  const userId = auth.user?.id ?? '';
  return useQuery({
    enabled: auth.status === 'ready' && Boolean(userId),
    queryKey: CREDIT_QUERY_KEYS.balance(userId),
    queryFn: getCreditBalance,
  });
}
