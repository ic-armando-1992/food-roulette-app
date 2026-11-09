import { forwardRef } from 'react';
import { Text, View } from 'react-native';

import colors from '@/theme/colors.json';
import { SHARING_LABELS } from '@/features/sharing/constants/sharing.labels';
import { AchievementShareCardProps } from '@/features/sharing/types/sharing.types';
import { ACHIEVEMENT_RARITY_COLORS } from '../constants/achievement.constants';
import { ACHIEVEMENT_LABELS } from '../constants/achievement.labels';
import { isLockedSecret } from '../utils/achievement-ui';
import { AchievementArt } from './AchievementArt';

export const AchievementShareCard = forwardRef<View, AchievementShareCardProps>(
  function AchievementShareCard({ achievement, size }, ref) {
    const concealed = isLockedSecret(achievement);
    const unlocked = Boolean(achievement.unlockedAt);
    const rarityColor = ACHIEVEMENT_RARITY_COLORS[achievement.rarity];
    const name = concealed ? ACHIEVEMENT_LABELS.secret.name : achievement.name;
    const target = concealed ? null : achievement.target;
    const progress = achievement.progress ?? 0;
    const progressLabel = unlocked
      ? SHARING_LABELS.achievementUnlocked
      : target === null
        ? SHARING_LABELS.achievementContinue
        : SHARING_LABELS.achievementPending(Math.min(progress, target), target);
    const artContainerSize = Math.round(size * 0.36);
    const artSize = Math.round(size * 0.315);
    const scale = size / 340;

    return (
      <View
        collapsable={false}
        ref={ref}
        style={{
          backgroundColor: colors.background,
          borderColor: rarityColor,
          borderRadius: Math.round(30 * scale),
          borderWidth: Math.max(2, Math.round(3 * scale)),
          height: size,
          overflow: 'hidden',
          padding: Math.round(22 * scale),
          width: size,
        }}
        testID="achievement-share-card"
      >
        <View
          style={{
            backgroundColor: `${rarityColor}1F`,
            borderRadius: size * 0.28,
            height: size * 0.56,
            position: 'absolute',
            right: -size * 0.2,
            top: -size * 0.2,
            width: size * 0.56,
          }}
        />
        <View
          style={{
            backgroundColor: `${colors.primary}14`,
            borderRadius: size * 0.22,
            bottom: -size * 0.18,
            height: size * 0.44,
            left: -size * 0.18,
            position: 'absolute',
            width: size * 0.44,
          }}
        />

        <View className="flex-row items-center justify-between">
          <Text
            className="font-black tracking-widest text-primary"
            style={{ fontSize: Math.max(11, Math.round(13 * scale)) }}
          >
            {SHARING_LABELS.brand}
          </Text>
          <Text style={{ fontSize: Math.round(24 * scale) }}>🎡</Text>
        </View>

        <View className="flex-1 items-center justify-center">
          <AchievementArt
            achievement={achievement}
            backgroundColor={`${rarityColor}18`}
            concealed={concealed}
            containerSize={artContainerSize}
            size={artSize}
          />
          <Text
            className="mt-2 text-center font-black text-foreground"
            numberOfLines={2}
            style={{
              fontSize: Math.max(19, Math.round(25 * scale)),
              lineHeight: Math.max(22, Math.round(28 * scale)),
            }}
          >
            {name}
          </Text>
          <Text
            className="mt-1 text-center font-extrabold uppercase tracking-wide"
            style={{
              color: rarityColor,
              fontSize: Math.max(10, Math.round(12 * scale)),
            }}
          >
            {ACHIEVEMENT_LABELS.rarity[achievement.rarity]}
          </Text>
        </View>

        <View
          className="items-center rounded-2xl py-2"
          style={{ backgroundColor: `${rarityColor}18` }}
        >
          <Text
            className="font-extrabold text-foreground"
            style={{ fontSize: Math.max(12, Math.round(14 * scale)) }}
          >
            {progressLabel}
          </Text>
          <Text
            className="mt-0.5 font-semibold text-mutedForeground"
            style={{ fontSize: Math.max(9, Math.round(11 * scale)) }}
          >
            {SHARING_LABELS.achievementCta}
          </Text>
        </View>
      </View>
    );
  },
);
