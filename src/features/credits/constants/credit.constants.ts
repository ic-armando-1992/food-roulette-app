export const CREDIT_QUERY_KEYS = {
  balance: (userId: string) => ['credits', 'balance', userId] as const,
} as const;
