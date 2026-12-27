import { apiRequest } from '@/api/client';
import { CreditBalance } from '@/api/contracts/credits';

export function getCreditBalance(): Promise<CreditBalance> {
  return apiRequest<CreditBalance>('/v1/credits/balance', {
    auth: 'required',
  });
}
