import { RefObject } from 'react';
import { View } from 'react-native';

import { UserAchievement } from '@/api/contracts/achievements';

export type ShareableViewRef = RefObject<View | null>;

export type ShareAvailability = 'available' | 'unavailable';

export type ShareableRestaurant = {
  id: string;
  name: string;
  formattedAddress?: string;
  rating?: number;
};

export type AchievementShareCardProps = {
  achievement: UserAchievement;
  size: number;
};
