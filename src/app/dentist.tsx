import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { LOTS } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function DentistDashboard() {
  const router = useRouter();
  const goBack = useBackTo('/');
  const newLots = LOTS.length;
  const { appointments } = useSchedule();
  const todayAppts = appointments
    .filter((a) => a.date === todayIso())
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={goBack} hitSlop={12} style={styles.backChip}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.title}>Клиника «Дентал-Люкс»</Text>
        <View style={styles.scoreRow}>
          <View style={styles.scoreChip}>
            <Text style={styles.score}>★ 4.9</Text>
          </View>
          <Text style={styles.scoreMeta}>SMILES Score · уровень сложности: высокий</Text>
        </View>
        <Pressable onPress={() => router.push('/doctor/o1')} hitSlop={6}>
          <Text style={styles.profileLink}>Смотреть мой профиль (как видит пациент) ›</Text>
        </Pressable>

        <View style={styles.statsGrid}>
          <Stat value={`${newLots}`} label="новых заявок" accent />
          <Stat value="12" label="выиграно за месяц" />
          <Stat value="68%" label="загрузка расписания" />
          <Stat value="284 500 ₽" label="оборот за месяц" />
        </View>

        <View style={styles.feedCard}>
          <Text style={styles.feedTitle}>Заявки пациентов</Text>
          <Text style={styles.feedText}>
            {newLots} новых заявки в вашем регионе. Предложите план лечения, пока заявка открыта.
          </Text>
          <Button label="Открыть заявки" variant="ink" onPress={() => router.push('/tenders')} />
        </View>

        <Pressable style={styles.scheduleCard} onPress={() => router.push('/schedule')}>
          <View style={styles.scheduleHead}>
            <Text style={styles.scheduleTitle}>📅 Моё расписание</Text>
            <Text style={styles.scheduleArrow}>›</Text>
          </View>
          {todayAppts.length > 0 ? (
            <Text style={styles.scheduleText}>
              Сегодня {todayAppts.length} приёма · ближайший в {todayAppts[0].time}
            </Text>
          ) : (
            <Text style={styles.scheduleText}>Сегодня приёмов нет — добавьте запись</Text>
          )}
          <Text style={styles.scheduleHint}>
            Выигранные заявки падают сюда автоматически
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function Stat({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <View style={[styles.statBox, accent && styles.statBoxAccent]}>
      <Text style={[styles.statValue, accent && styles.statValueAccent]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.md },
  backChip: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: 6,
    marginBottom: tokens.spacing.sm,
  },
  back: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm },
  scoreChip: {
    backgroundColor: tokens.color.dentist,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
  },
  score: { fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  scoreMeta: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, flex: 1 },
  profileLink: { fontSize: tokens.font.sizeSm, color: tokens.color.dentistDeep, fontWeight: tokens.font.weightMedium, marginTop: tokens.spacing.xs },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: tokens.spacing.md, marginTop: tokens.spacing.sm },
  statBox: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    gap: 2,
    ...tokens.shadow.card,
  },
  statBoxAccent: { backgroundColor: tokens.color.dentistSoft },
  statValue: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  statValueAccent: { color: tokens.color.dentistDeep },
  statLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  feedCard: {
    backgroundColor: tokens.color.dentist,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.lg,
    gap: tokens.spacing.sm,
    marginTop: tokens.spacing.md,
    ...tokens.shadow.card,
  },
  feedTitle: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  feedText: { fontSize: tokens.font.sizeSm, color: tokens.color.ink, opacity: 0.75, lineHeight: 22, marginBottom: tokens.spacing.sm },
  scheduleCard: {
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.lg,
    gap: tokens.spacing.xs,
    marginTop: tokens.spacing.lg,
  },
  scheduleHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  scheduleTitle: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  scheduleArrow: { fontSize: tokens.font.sizeXl, color: tokens.color.dentistDeep },
  scheduleText: { fontSize: tokens.font.sizeMd, color: tokens.color.text },
  scheduleHint: { fontSize: tokens.font.sizeXs, color: tokens.color.dentistDeep },
});
