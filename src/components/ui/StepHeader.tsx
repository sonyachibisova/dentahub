import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

type StepHeaderProps = {
  title: string;
  step: number;
  total: number;
};

export function StepHeader({ title, step, total }: StepHeaderProps) {
  const goBack = useBackTo('/patient');

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <Pressable onPress={goBack} hitSlop={12} style={styles.backChip}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <View style={styles.counterChip}>
          <Text style={styles.counter}>
            Шаг {step} из {total}
          </Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${(step / total) * 100}%` }]} />
      </View>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backChip: {
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 6,
  },
  back: {
    fontSize: tokens.font.sizeSm,
    color: tokens.color.text,
    fontWeight: tokens.font.weightMedium,
  },
  counterChip: {
    backgroundColor: tokens.color.clientSoft,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 6,
  },
  counter: {
    fontSize: tokens.font.sizeXs,
    color: tokens.color.clientDeep,
    fontWeight: tokens.font.weightMedium,
  },
  progressTrack: {
    height: 8,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.surface,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.client,
  },
  title: {
    fontSize: tokens.font.sizeXl,
    fontWeight: tokens.font.weightBold,
    color: tokens.color.text,
  },
});
