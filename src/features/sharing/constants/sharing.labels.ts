import { ShareableRestaurant } from '../types/sharing.types';

export const SHARING_LABELS = {
  brand: 'FOOD ROULETTE',
  achievementDialogTitle: 'Compartir logro de Food Roulette',
  achievementUnlocked: '¡Logro desbloqueado!',
  achievementPending: (progress: number, target: number) =>
    `Progreso: ${progress} de ${target}`,
  achievementContinue: 'Sigue explorando',
  achievementCta: 'Gira. Descubre. Comparte.',
  restaurantDialogTitle: 'Compartir restaurante',
  restaurantMessage: (restaurant: ShareableRestaurant, mapsUri?: string) =>
    [
      `🎡 Encontré ${restaurant.name} con Food Roulette`,
      restaurant.formattedAddress ? `📍 ${restaurant.formattedAddress}` : null,
      restaurant.rating !== undefined
        ? `⭐ ${restaurant.rating.toFixed(1)}`
        : null,
      mapsUri ? `🗺️ Ver en Maps: ${mapsUri}` : null,
      '',
      'Descubre tu próximo lugar con Food Roulette 🎡',
    ]
      .filter((line): line is string => line !== null)
      .join('\n'),
} as const;
