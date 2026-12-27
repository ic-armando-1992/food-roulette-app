import * as Sharing from 'expo-sharing';
import { Share } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { SHARING_FILE_OPTIONS } from '../constants/sharing.constants';
import { SHARING_LABELS } from '../constants/sharing.labels';
import {
  ShareableRestaurant,
  ShareAvailability,
  ShareableViewRef,
} from '../types/sharing.types';

export async function shareRestaurant(
  restaurant: ShareableRestaurant,
  mapsUri?: string,
): Promise<boolean> {
  const result = await Share.share(
    {
      message: SHARING_LABELS.restaurantMessage(restaurant, mapsUri),
      title: SHARING_LABELS.restaurantDialogTitle,
    },
    { dialogTitle: SHARING_LABELS.restaurantDialogTitle },
  );

  return result.action === Share.sharedAction;
}

export async function shareAchievementCard(
  cardRef: ShareableViewRef,
): Promise<ShareAvailability> {
  if (!(await Sharing.isAvailableAsync())) return 'unavailable';
  if (!cardRef.current)
    throw new Error('Achievement share card is unavailable');

  const capturedUri = await captureRef(cardRef, {
    format: SHARING_FILE_OPTIONS.format,
    quality: 1,
    result: SHARING_FILE_OPTIONS.result,
  });
  const fileUri = capturedUri.startsWith('file://')
    ? capturedUri
    : `file://${capturedUri}`;

  await Sharing.shareAsync(fileUri, {
    dialogTitle: SHARING_LABELS.achievementDialogTitle,
    mimeType: SHARING_FILE_OPTIONS.mimeType,
    UTI: SHARING_FILE_OPTIONS.uti,
  });

  return 'available';
}
