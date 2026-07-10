import { useRouter } from 'expo-router';
import { Camera, ChevronRight, Clock3, MapPin } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip, ScreenHeader } from '@/components/smiles/ui';
import { COMPLEXITY_LABEL, LOTS } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const FILTERS = ['Все', 'Срочные', 'Терапия', 'Хирургия', 'Ортодонтия', 'Гигиена'] as const;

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
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Заявки пациентов" onBack={goBack} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersScroll}
        contentContainerStyle={styles.filters}
      >
        {FILTERS.map((f) => (
          <Chip
            key={f}
            label={f}
            tone="lime"
            active={f === filter}
            onPress={() => setFilter(f)}
          />
        ))}
      </ScrollView>

      <ScrollView
        style={styles.listScroll}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {lots.map((l) => (
          <Pressable
            key={l.id}
            onPress={() => router.push(`/tenders/${l.id}`)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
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
              <View style={styles.metaItem}>
                <MapPin size={14} color={tokens.color.textMuted} />
                <Text style={styles.meta}>{l.city}</Text>
              </View>
              <View style={styles.metaItem}>
                <Camera size={14} color={tokens.color.textMuted} />
                <Text style={styles.meta}>{l.photosCount} фото</Text>
              </View>
              <Text style={styles.meta}>сложность: {COMPLEXITY_LABEL[l.complexity]}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.footerRow}>
              <View style={styles.flex1}>
                <Text style={styles.medianLabel}>медиана предложений</Text>
                <Text style={styles.median}>{l.medianPrice.toLocaleString('ru-RU')} ₽</Text>
              </View>
              <View style={styles.timeChip}>
                <Clock3 size={13} color={tokens.color.dentistDeep} />
                <Text style={styles.timeLeft}>
                  {l.hoursLeft} ч · {l.offersCount} ставок
                </Text>
              </View>
              <ChevronRight size={20} color={tokens.color.textMuted} />
            </View>
          </Pressable>
        ))}
        {lots.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Нет заявок по этому фильтру.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  filtersScroll: { flexGrow: 0, flexShrink: 0 },
  filters: { gap: 8, paddingHorizontal: 20, paddingBottom: 12, alignItems: 'flex-start' },

  listScroll: { flex: 1 },
  list: { paddingHorizontal: 20, paddingBottom: 32, gap: 12 },
  card: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  specChip: {
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  spec: {
    fontSize: 11,
    fontFamily: fonts.extrabold,
    color: tokens.color.dentistDeep,
    textTransform: 'uppercase',
  },
  urgentChip: {
    backgroundColor: tokens.color.dangerSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  urgent: { fontSize: 11, fontFamily: fonts.bold, color: tokens.color.danger },

  lotTitle: { marginTop: 12, fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.text },
  aiSummary: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20,
    color: tokens.color.textMuted,
  },

  metaRow: { marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 12, rowGap: 4 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  meta: { fontSize: 13, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  divider: { marginTop: 12, height: 1, backgroundColor: tokens.color.border },

  footerRow: { marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  medianLabel: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  median: { marginTop: 2, fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.dentistDeep },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  timeLeft: { fontSize: 12, fontFamily: fonts.bold, color: tokens.color.dentistDeep },

  empty: {
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: tokens.color.border,
    backgroundColor: 'rgba(241,245,251,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
});
