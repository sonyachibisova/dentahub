import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import {
  formatDayLabel,
  useSchedule,
  type Appointment,
} from '@/features/schedule/ScheduleContext';
import { WeekGrid } from '@/features/schedule/WeekGrid';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

type Mode = 'day' | 'week';

export default function ScheduleScreen() {
  const router = useRouter();
  const goBack = useBackTo('/dentist');
  const { appointments, remove } = useSchedule();
  const [mode, setMode] = useState<Mode>('day');

  const days = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const a of [...appointments].sort((x, y) =>
      x.date === y.date ? x.time.localeCompare(y.time) : x.date.localeCompare(y.date)
    )) {
      const list = map.get(a.date) ?? [];
      list.push(a);
      map.set(a.date, list);
    }
    return Array.from(map.entries());
  }, [appointments]);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.title}>Расписание</Text>

        <View style={styles.toggle}>
          {(['day', 'week'] as Mode[]).map((m) => (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              style={[styles.toggleBtn, mode === m && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, mode === m && styles.toggleTextActive]}>
                {m === 'day' ? 'День' : 'Неделя'}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.subtitle}>
          {mode === 'week'
            ? 'Перетащите приём, чтобы перенести его на другой день или время.'
            : 'Выигранные заявки попадают сюда автоматически.'}
        </Text>
      </View>

      {mode === 'week' ? (
        <View style={styles.weekWrap}>
          <WeekGrid />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {days.map(([date, items]) => (
            <View key={date} style={styles.dayBlock}>
              <Text style={styles.dayLabel}>{formatDayLabel(date)}</Text>
              {items.map((a) => (
                <View key={a.id} style={styles.appt}>
                  <View style={styles.timeCol}>
                    <Text style={styles.time}>{a.time}</Text>
                    <Text style={styles.dur}>{a.durationMin}′</Text>
                  </View>
                  <View style={styles.apptBody}>
                    <Text style={styles.apptTitle}>{a.title}</Text>
                    <Text style={styles.apptPatient}>{a.patient}</Text>
                    {a.source === 'tender' ? (
                      <View style={styles.tenderBadge}>
                        <Text style={styles.tenderBadgeText}>
                          🏆 из заявки{a.price ? ` · ${a.price.toLocaleString('ru-RU')} ₽` : ''}
                        </Text>
                      </View>
                    ) : (
                      <View style={styles.manualBadge}>
                        <Text style={styles.manualBadgeText}>добавлено вручную</Text>
                      </View>
                    )}
                  </View>
                  <Pressable onPress={() => remove(a.id)} hitSlop={8} style={styles.removeBtn}>
                    <Text style={styles.removeText}>✕</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      )}

      <View style={styles.footer}>
        <Button label="＋ Добавить запись" tone="dentist" onPress={() => router.push('/schedule/new')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  header: { paddingHorizontal: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.dentistDeep, fontWeight: tokens.font.weightMedium },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  toggle: {
    flexDirection: 'row',
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: tokens.radius.pill,
    padding: 3,
    alignSelf: 'flex-start',
  },
  toggleBtn: { paddingHorizontal: tokens.spacing.lg, height: 34, borderRadius: tokens.radius.pill, alignItems: 'center', justifyContent: 'center' },
  toggleBtnActive: { backgroundColor: tokens.color.dentist },
  toggleText: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, fontWeight: tokens.font.weightMedium },
  toggleTextActive: { color: tokens.color.text, fontWeight: tokens.font.weightBold },
  subtitle: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 20 },

  weekWrap: { flex: 1, paddingHorizontal: tokens.spacing.md, paddingTop: tokens.spacing.sm },

  list: { padding: tokens.spacing.lg, gap: tokens.spacing.lg },
  dayBlock: { gap: tokens.spacing.sm },
  dayLabel: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, textTransform: 'capitalize' },
  appt: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    alignItems: 'center',
    ...tokens.shadow.card,
  },
  timeCol: { alignItems: 'center', width: 52, gap: 2 },
  time: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.dentistDeep },
  dur: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  apptBody: { flex: 1, gap: 4 },
  apptTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  apptPatient: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  tenderBadge: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 2,
    marginTop: 2,
  },
  tenderBadgeText: { fontSize: tokens.font.sizeXs, color: tokens.color.dentistDeep, fontWeight: tokens.font.weightMedium },
  manualBadge: { alignSelf: 'flex-start', marginTop: 2 },
  manualBadgeText: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  removeBtn: { padding: 4 },
  removeText: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },
});
