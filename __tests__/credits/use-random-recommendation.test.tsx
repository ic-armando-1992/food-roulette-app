import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react-native';
import { PropsWithChildren } from 'react';
import { requestRandomRecommendation } from '@/api/endpoints/recommendations.api';
import { useAuth } from '@/features/auth/providers/AuthProvider';
import { CREDIT_QUERY_KEYS } from '@/features/credits/constants/credit.constants';
import { useRandomRecommendation } from '@/features/discovery/hooks/useRandomRecommendation';
import { buildRecommendation } from '../../test-support/recommendation.fixture';

jest.mock('@/api/endpoints/recommendations.api', () => ({
  requestRandomRecommendation: jest.fn(),
}));
jest.mock('@/features/auth/providers/AuthProvider', () => ({
  useAuth: jest.fn(),
}));

describe('useRandomRecommendation credits', () => {
  it('replaces the cached server balance after a charged spin', async () => {
    const userId = '11111111-1111-4111-8111-111111111111';
    const queryClient = new QueryClient({
      defaultOptions: {
        mutations: { gcTime: Infinity, retry: false },
        queries: { gcTime: Infinity, retry: false },
      },
    });
    const response = buildRecommendation();
    jest.mocked(useAuth).mockReturnValue({
      beginGoogleAccountUpgrade: jest.fn(),
      confirmGoogleAccountSwitch: jest.fn(),
      dismissSessionRecoveryNotice: jest.fn(),
      logout: jest.fn(),
      retry: jest.fn(),
      sessionRecoveryNoticeVisible: false,
      status: 'ready',
      user: {
        id: userId,
        isGuest: true,
        displayName: null,
        avatarUrl: null,
        createdAt: '2030-01-01T00:00:00.000Z',
      },
    });
    jest.mocked(requestRandomRecommendation).mockResolvedValue(response);

    const wrapper = ({ children }: PropsWithChildren) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
    const { result, unmount } = renderHook(() => useRandomRecommendation(), {
      wrapper,
    });

    await act(async () => {
      await result.current.recommend({
        spinId: '33333333-3333-4333-8333-333333333333',
        latitude: 32.5149,
        longitude: -117.0382,
        countryCode: 'MX',
        radiusMeters: 3_000,
      });
    });

    expect(queryClient.getQueryData(CREDIT_QUERY_KEYS.balance(userId))).toEqual(
      response.creditBalance,
    );
    unmount();
    queryClient.clear();
  });
});
