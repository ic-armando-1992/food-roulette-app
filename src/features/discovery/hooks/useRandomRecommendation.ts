import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useRef } from 'react';

import {
  RandomRecommendationRequest,
  RandomRecommendationResponse,
} from '@/api/contracts/recommendations';
import { requestRandomRecommendation } from '@/api/endpoints/recommendations.api';
import { useAuth } from '@/features/auth/providers/AuthProvider';
import { CREDIT_QUERY_KEYS } from '@/features/credits/constants/credit.constants';

export function useRandomRecommendation() {
  const auth = useAuth();
  const queryClient = useQueryClient();
  const userId = auth.user?.id ?? '';
  const mutation = useMutation({
    mutationFn: requestRandomRecommendation,
    mutationKey: ['recommendations', 'random'],
    retry: false,
    onSuccess: (response) => {
      if (userId) {
        queryClient.setQueryData(
          CREDIT_QUERY_KEYS.balance(userId),
          response.creditBalance,
        );
      }
    },
  });
  const requestInFlight = useRef(false);

  const recommend = useCallback(
    async (
      request: RandomRecommendationRequest,
    ): Promise<RandomRecommendationResponse | null> => {
      if (requestInFlight.current) {
        return null;
      }

      requestInFlight.current = true;

      try {
        return await mutation.mutateAsync(request);
      } finally {
        requestInFlight.current = false;
      }
    },
    [mutation],
  );

  return { ...mutation, recommend };
}
