const CREDIT_RENEWAL_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  hour: 'numeric',
  hour12: true,
  minute: '2-digit',
  month: 'long',
  weekday: 'long',
};

export function formatCreditRenewal(
  value: string | undefined,
  locale = 'es-MX',
  timeZone?: string,
): string | null {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(locale, {
    ...CREDIT_RENEWAL_FORMAT_OPTIONS,
    ...(timeZone ? { timeZone } : {}),
  }).format(date);
}
