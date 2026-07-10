import { useRouter } from 'expo-router';
import { Bell, Check, Clock3, Sparkle } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, SectionTitle } from '@/components/smiles/ui';
import {
  ACTIVE_TREATMENT,
  HISTORY,
  LOYALTY,
  REMINDERS,
} from '@/features/retention/retention';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function HealthScreen() {
  const router = useRouter();
  const goBack = useBackTo('/patient');
  const stages = ACTIVE_TREATMENT.stages;
  const doneCount = stages.filter((s) => s.done).length;
  const loyaltyPct = (LOYALTY.points / (LOYALTY.points + LOYALTY.toNextTier)) * 100;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Моё здоровье" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Лояльность */}
        <View style={styles.loyalty}>
          <View style={styles.loyaltyHead}>
            <View style={styles.tierBadge}>
              <Sparkle size={16} color={tokens.color.white} />
              <Text style={styles.tierText}>{LOYALTY.tier}</Text>
            </View>
            <Text style={styles.points}>{LOYALTY.points} баллов</Text>
          </View>
          <View style={styles.loyaltyTrack}>
            <View style={[styles.loyaltyFill, { width: `${loyaltyPct}%` }]} />
          </View>
          <Text style={styles.loyaltyNote}>
            До уровня «{LOYALTY.nextTier}» — {LOYALTY.toNextTier} баллов. Баллы начисляются за
            лечение и отзывы, ими можно оплатить до 20% визита.
          </Text>
        </View>

        {/* Напоминания */}
        <SectionTitle style={styles.section}>Напоминания</SectionTitle>
        <View style={styles.stack}>
          {REMINDERS.map((r, i) => (
            <View key={i} style={styles.reminder}>
              <View style={styles.reminderIcon}>
                <Text style={styles.reminderEmoji}>{r.icon}</Text>
              </View>
              <View style={styles.flex1}>
                <Text style={styles.reminderTitle}>{r.text}</Text>
                <Text style={styles.reminderSub}>{r.due}</Text>
              </View>
              <Pressable onPress={() => router.push('/clinics')} hitSlop={8}>
                <Text style={styles.reminderCta}>Записаться</Text>
              </Pressable>
            </View>
          ))}
        </View>

        {/* Текущее лечение */}
        <SectionTitle style={styles.section}>Текущее лечение</SectionTitle>
        <View style={styles.treatCard}>
          <Text style={styles.treatTitle}>{ACTIVE_TREATMENT.title}</Text>
          <Text style={styles.treatClinic}>{ACTIVE_TREATMENT.clinic}</Text>
          <Text style={styles.treatStage}>
            Этап {doneCount} из {stages.length}
          </Text>
          <View style={styles.treatTrack}>
            <View style={[styles.treatFill, { width: `${(doneCount / stages.length) * 100}%` }]} />
          </View>
          <View style={styles.stages}>
            {stages.map((s, i) => (
              <View key={i} style={styles.stageRow}>
                <View style={[styles.stageDot, s.done ? styles.stageDotDone : styles.stageDotTodo]}>
                  {s.done ? (
                    <Check size={14} color={tokens.color.white} strokeWidth={3} />
                  ) : (
                    <Clock3 size={12} color={tokens.color.textMuted} />
                  )}
                </View>
                <Text style={[styles.stageName, !s.done && styles.stageNameTodo]}>{s.name}</Text>
                {s.date ? <Text style={styles.stageDate}>{s.date}</Text> : null}
              </View>
            ))}
          </View>
        </View>

        {/* История лечения */}
        <SectionTitle style={styles.section}>История лечения</SectionTitle>
        <View style={styles.historyStack}>
          {HISTORY.map((h, i) => (
            <View key={i} style={styles.historyRow}>
              <View style={styles.flex1}>
                <Text style={styles.historyTitle}>{h.title}</Text>
                <Text style={styles.historyClinic}>{h.clinic}</Text>
              </View>
              <Text style={styles.historyDate}>{h.date}</Text>
            </View>
          ))}
        </View>

        <View style={styles.bellWrap}>
          <PillButton
            variant="ghost"
            label="Настроить уведомления"
            iconLeft={<Bell size={20} color={tokens.color.text} />}
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  flex1: { flex: 1 },

  loyalty: {
    borderRadius: 28,
    backgroundColor: tokens.color.client,
    padding: 20,
    shadowColor: tokens.color.client,
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  loyaltyHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tierText: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.white },
  points: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.white },
  loyaltyTrack: {
    marginTop: 16,
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.25)',
    overflow: 'hidden',
  },
  loyaltyFill: { height: '100%', borderRadius: 999, backgroundColor: tokens.color.white },
  loyaltyNote: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.92)',
  },

  section: { marginTop: 24, marginBottom: 12 },
  stack: { gap: 12 },

  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  reminderIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: tokens.color.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderEmoji: { fontSize: 20 },
  reminderTitle: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text, lineHeight: 20 },
  reminderSub: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted, marginTop: 2 },
  reminderCta: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.info },

  treatCard: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 20,
  },
  treatTitle: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.text },
  treatClinic: { marginTop: 2, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  treatStage: { marginTop: 12, fontSize: 14, fontFamily: fonts.bold, color: tokens.color.textMuted },
  treatTrack: {
    marginTop: 4,
    height: 8,
    borderRadius: 999,
    backgroundColor: tokens.color.surface,
    overflow: 'hidden',
  },
  treatFill: { height: '100%', borderRadius: 999, backgroundColor: tokens.color.client },
  stages: { marginTop: 16, gap: 12 },
  stageRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stageDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stageDotDone: { backgroundColor: tokens.color.success },
  stageDotTodo: { borderWidth: 2, borderColor: tokens.color.border, backgroundColor: tokens.color.white },
  stageName: { flex: 1, fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text },
  stageNameTodo: { color: tokens.color.textMuted },
  stageDate: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  historyStack: { gap: 8 },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  historyTitle: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text },
  historyClinic: { marginTop: 2, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  historyDate: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  bellWrap: { marginTop: 24 },
});
