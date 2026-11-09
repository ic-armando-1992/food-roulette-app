export const CREDIT_LABELS = {
  available: (count: number) =>
    `${count} ${count === 1 ? 'giro disponible' : 'giros disponibles'}`,
  empty: 'Ya usaste tus giros disponibles.',
  loading: 'Consultando giros…',
  renews: 'Nuevos giros gratis en el próximo corte diario.',
  unavailable: 'No pudimos consultar tus giros.',
} as const;
