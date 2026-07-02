import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { COMPLEXITY_LABEL, LOTS } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

const FILTERS = ['Все', 'Срочные', 'Терапия', 'Хирургия', 'Ортодонтия', 'Гигиена'] as const;
const webNoOutline: any = Platform.OS === 'web' ? { outlineStyle: 'none' } : null;

export default function TendersFeed() {
  const router = useRouter();
  const goBack = useBackTo('/dentist');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Все');

  const lots = LOTS.filter((l) => {
    if (filter === 'Все') return true;
    if (filter === 'Срочные') return l.urgent;
    return l.specialization === filter;
  });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={12} style={styles.backChip}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.title}>Заявки пациентов</Text>
      </View>

      <View style={styles.chips}>
        {FILTERS.map((f) => {
          const active = f === filter;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.chip, active && styles.chipActive, webNoOutline]}
            >
              <Text
                numberOfLines={1}
                style={[styles.chipText, active && styles.chipTextActive]}
              >
                {f}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {lots.map((l) => (
          <Pressable key={l.id} style={styles.card} onPress={() => router.push(`/tenders/${l.id}`)}>
            <View style={styles.cardTop}>
              <View style={styles.specChip}>
                <Text style={styles.spec}>{l.specialization}</Text>
              </View>
              {l.urgent && (
                <View style={styles.urgentChip}>
                  <Text style={styles.urgent}>● срочно</Text>
                </View>
              )}
            </View>
            <Text style={styles.lotTitle}>{l.title}</Text>
            <Text style={styles.aiSummary}>{l.aiSummary}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>📍 {l.city}</Text>
              <Text style={styles.meta}>📷 {l.photosCount} фото</Text>
              <Text style={styles.meta}>сложность: {COMPLEXITY_LABEL[l.complexity]}</Text>
            </View>
            <View style={styles.footerRow}>
              <Text style={styles.median}>медиана {l.medianPrice.toLocaleString('ru-RU')} ₽</Text>
              <View style={styles.timeChip}>
                <Text style={styles.timeLeft}>⏳ {l.hoursLeft} ч · {l.offersCount} ставок</Text>
              </View>
            </View>
          </Pressable>
        ))}
        {lots.length === 0 && (
          <Text style={styles.empty}>Нет заявок по этому фильтру.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  header: { paddingHorizontal: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  backChip: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 6,
  },
  back: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.sm,
  },
  chip: {
    height: 38,
    paddingHorizontal: tokens.spacing.md,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.supplierSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: tokens.color.supplierDeep },
  chipText: {
    fontSize: tokens.font.sizeSm,
    lineHeight: 18,
    color: tokens.color.supplierDeep,
    fontWeight: tokens.font.weightMedium,
  },
  chipTextActive: { color: tokens.color.white },
  list: { paddingHorizontal: tokens.spacing.lg, paddingBottom: tokens.spacing.xxl, gap: tokens.spacing.md },
  card: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  specChip: {
    backgroundColor: tokens.color.supplier,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  spec: { fontSize: tokens.font.sizeXs, color: tokens.color.ink, fontWeight: tokens.font.weightBold, textTransform: 'uppercase' },
  urgentChip: {
    backgroundColor: tokens.color.dangerSoft,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  urgent: { fontSize: tokens.font.sizeXs, color: tokens.color.danger, fontWeight: tokens.font.weightMedium },
  lotTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginTop: tokens.spacing.xs },
  aiSummary: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 20 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: tokens.spacing.md, marginTop: tokens.spacing.xs },
  meta: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: tokens.spacing.sm },
  median: { fontSize: tokens.font.sizeSm, color: tokens.color.supplierDeep, fontWeight: tokens.font.weightBold },
  timeChip: {
    backgroundColor: tokens.color.supplierSoft,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  timeLeft: { fontSize: tokens.font.sizeXs, color: tokens.color.supplierDeep },
  empty: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, textAlign: 'center', marginTop: tokens.spacing.xl },
});
