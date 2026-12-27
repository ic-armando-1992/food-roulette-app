import { formatCreditRenewal } from '@/features/credits/utils/formatCreditRenewal';

describe('formatCreditRenewal', () => {
  it('formats the server renewal instant in the requested local time zone', () => {
    expect(
      formatCreditRenewal(
        '2030-01-02T00:00:00.000Z',
        'es-MX',
        'America/Los_Angeles',
      ),
    ).toBe('martes, 1 de enero, 4:00 p.m.');
  });

  it('returns null when the server value is absent or invalid', () => {
    expect(formatCreditRenewal(undefined)).toBeNull();
    expect(formatCreditRenewal('not-a-date')).toBeNull();
  });
});
