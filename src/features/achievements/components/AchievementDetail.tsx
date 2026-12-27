import { Share2, X } from 'lucide-react-native';
import { useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Button } from '@/components/ui/Button';
import { notify } from '@/core/notifications/notify';
import { formatLongDate } from '@/core/utils/format-date';
import { ACHIEVEMENT_SHARE_CARD } from '@/features/sharing/constants/sharing.constants';
import { shareAchievementCard } from '@/features/sharing/services/sharing.service';
import colors from '@/theme/colors.json';
import { ACHIEVEMENT_RARITY_COLORS } from '../constants/achievement.constants';
import { ACHIEVEMENT_LABELS } from '../constants/achievement.labels';
import { AchievementDetailProps } from '../types/achievement.types';
import { isLockedSecret } from '../utils/achievement-ui';
import { AchievementShareCard } from './AchievementShareCard';

export function AchievementDetail({
  achievement,
  onClose,
}: AchievementDetailProps) {
  const { width } = useWindowDimensions();
  const shareCardRef = useRef<View>(null);
  const [isSharing, setIsSharing] = useState(false);
  if (!achievement) return null;
  const color = ACHIEVEMENT_RARITY_COLORS[achievement.rarity];
  const unlocked = Boolean(achievement.unlockedAt);
  const concealed = isLockedSecret(achievement);
  const description = concealed
    ? ACHIEVEMENT_LABELS.secret.description
    : achievement.description;
  const target = concealed ? null : achievement.target;
  const shareCardSize = Math.min(
    ACHIEVEMENT_SHARE_CARD.maximumSize,
    Math.max(
      ACHIEVEMENT_SHARE_CARD.minimumSize,
      width - ACHIEVEMENT_SHARE_CARD.screenHorizontalInset,
    ),
  );

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const availability = await shareAchievementCard(shareCardRef);
      if (availability === 'unavailable') {
        notify.error(ACHIEVEMENT_LABELS.error.sharingUnavailable);
      }
    } catch {
      notify.error(ACHIEVEMENT_LABELS.error.sharing);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible>
      <View className="flex-1 justify-end bg-black/40">
        <View
          className="rounded-t-[36px] bg-background px-6 pt-5"
          style={{ maxHeight: '92%' }}
        >
          <Pressable
            accessibilityLabel={ACHIEVEMENT_LABELS.accessibility.closeDetail}
            accessibilityRole="button"
            className="self-end rounded-full bg-surfaceSecondary p-3"
            onPress={onClose}
          >
            <X color={colors.foreground} size={22} />
          </Pressable>
          <ScrollView
            contentContainerClassName="items-center pb-10"
            showsVerticalScrollIndicator={false}
          >
            <AchievementShareCard
              achievement={achievement}
              ref={shareCardRef}
              size={shareCardSize}
            />
            <Text className="mt-1 font-extrabold uppercase" style={{ color }}>
              {ACHIEVEMENT_LABELS.rarity[achievement.rarity]}
            </Text>
            <Text className="mt-4 text-center text-base leading-6 text-mutedForeground">
              {description}
            </Text>
            <View className="mt-5 w-full flex-row justify-between rounded-3xl bg-surface p-4">
              <Text className="font-bold text-foreground">
                {ACHIEVEMENT_LABELS.xpReward(achievement.xpReward)}
              </Text>
              <Text className="font-semibold text-mutedForeground">
                {target === null
                  ? ACHIEVEMENT_LABELS.secretRequirement
                  : ACHIEVEMENT_LABELS.progress(
                      achievement.progress ?? 0,
                      target,
                    )}
              </Text>
            </View>
            {unlocked && achievement.unlockedAt ? (
              <Text className="mt-4 font-semibold text-success">
                {ACHIEVEMENT_LABELS.unlockedOn(
                  formatLongDate(achievement.unlockedAt, 'es-MX') ?? '',
                )}
              </Text>
            ) : null}
            <View className="mt-5 w-full">
              <Button
                icon={<Share2 color={colors.primaryForeground} size={19} />}
                label={ACHIEVEMENT_LABELS.shareAchievement}
                loading={isSharing}
                onPress={() => void handleShare()}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
