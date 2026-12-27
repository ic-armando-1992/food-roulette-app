export const CREDIT_LABELS = {
  available: (count: number) =>
    `${count} ${count === 1 ? 'giro disponible' : 'giros disponibles'}`,
  empty: 'Ya usaste tus giros disponibles.',
  loading: 'Consultando giros…',
  renews: (count: number, dateTime: string | null) =>
    dateTime
      ? `Recibirás ${count} ${count === 1 ? 'giro gratis' : 'giros gratis'} el ${dateTime} (hora local).`
      : 'Nuevos giros gratis en el próximo corte diario.',
  unavailable: 'No pudimos consultar tus giros.',
} as const;
