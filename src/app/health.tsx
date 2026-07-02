import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import {
  ACTIVE_TREATMENT,
  HISTORY,
  LOYALTY,
  REMINDERS,
} from '@/features/retention/retention';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

export default function HealthScreen() {
  const goBack = useBackTo('/patient');
  const doneStages = ACTIVE_TREATMENT.stages.filter((s) => s.done).length;
  const progress = doneStages / ACTIVE_TREATMENT.stages.length;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.title}>Моё здоровье</Text>

        {/* Лояльность */}
        <View style={styles.loyaltyCard}>
          <View style={styles.loyaltyHead}>
            <Text style={styles.loyaltyTier}>⭐ {LOYALTY.tier}</Text>
            <Text style={styles.loyaltyPoints}>{LOYALTY.points} баллов</Text>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${(LOYALTY.points / (LOYALTY.points + LOYALTY.toNextTier)) * 100}%` }]} />
          </View>
          <Text style={styles.loyaltyNote}>
            До уровня «{LOYALTY.nextTier}» — {LOYALTY.toNextTier} баллов. Баллы начисляются за
            лечение и отзывы, ими можно оплатить до 20% визита.
          </Text>
        </View>

        {/* Напоминания */}
        <Text style={styles.section}>Напоминания</Text>
        {REMINDERS.map((r, i) => (
          <View key={i} style={styles.reminderCard}>
            <Text style={styles.reminderIcon}>{r.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.reminderText}>{r.text}</Text>
              <Text style={styles.reminderDue}>{r.due}</Text>
            </View>
            <Text style={styles.reminderCta}>Записаться</Text>
          </View>
        ))}

        {/* Активное лечение — контроль этапов */}
        <Text style={styles.section}>Текущее лечение</Text>
        <View style={styles.card}>
          <Text style={styles.treatTitle}>{ACTIVE_TREATMENT.title}</Text>
          <Text style={styles.treatClinic}>{ACTIVE_TREATMENT.clinic}</Text>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.treatProgress}>Этап {doneStages} из {ACTIVE_TREATMENT.stages.length}</Text>

          <View style={styles.stages}>
            {ACTIVE_TREATMENT.stages.map((s, i) => (
              <View key={i} style={styles.stageRow}>
                <View style={[styles.stageDot, s.done && styles.stageDotDone]}>
                  {s.done && <Text style={styles.stageCheck}>✓</Text>}
                </View>
                <Text style={[styles.stageName, s.done && styles.stageNameDone]}>{s.name}</Text>
                {s.date && <Text style={styles.stageDate}>{s.date}</Text>}
              </View>
            ))}
          </View>
        </View>

        {/* История лечения */}
        <Text style={styles.section}>История лечения</Text>
        {HISTORY.map((h, i) => (
          <View key={i} style={styles.historyRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.historyTitle}>{h.title}</Text>
              <Text style={styles.historyClinic}>{h.clinic}</Text>
            </View>
            <Text style={styles.historyDate}>{h.date}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button label="Настроить уведомления" variant="ghost" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.brand, fontWeight: tokens.font.weightMedium, marginBottom: tokens.spacing.sm },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },

  loyaltyCard: { backgroundColor: tokens.color.client, borderRadius: tokens.radius.lg, padding: tokens.spacing.lg, gap: tokens.spacing.sm, marginTop: tokens.spacing.md, ...tokens.shadow.card },
  loyaltyHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  loyaltyTier: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  loyaltyPoints: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  loyaltyNote: { fontSize: tokens.font.sizeXs, color: tokens.color.ink, opacity: 0.7, lineHeight: 17 },

  section: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginTop: tokens.spacing.lg },
  card: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: tokens.spacing.sm, ...tokens.shadow.card },

  reminderCard: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, backgroundColor: tokens.color.clientSoft, borderRadius: tokens.radius.md, padding: tokens.spacing.md },
  reminderIcon: { fontSize: 22 },
  reminderText: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  reminderDue: { fontSize: tokens.font.sizeXs, color: tokens.color.clientDeep },
  reminderCta: { fontSize: tokens.font.sizeSm, color: tokens.color.clientDeep, fontWeight: tokens.font.weightBold },

  treatTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  treatClinic: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  treatProgress: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  barTrack: { height: 8, borderRadius: tokens.radius.pill, backgroundColor: 'rgba(0,0,0,0.1)', overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: tokens.color.clientDeep, borderRadius: tokens.radius.pill },

  stages: { gap: tokens.spacing.sm, marginTop: tokens.spacing.xs },
  stageRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm },
  stageDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: tokens.color.border, alignItems: 'center', justifyContent: 'center' },
  stageDotDone: { backgroundColor: tokens.color.client, borderColor: tokens.color.client },
  stageCheck: { color: tokens.color.ink, fontSize: 12, fontWeight: tokens.font.weightBold },
  stageName: { flex: 1, fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  stageNameDone: { color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  stageDate: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },

  historyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: tokens.color.surface, borderRadius: tokens.radius.md, padding: tokens.spacing.md, marginTop: tokens.spacing.xs },
  historyTitle: { fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  historyClinic: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  historyDate: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },

  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },
});
