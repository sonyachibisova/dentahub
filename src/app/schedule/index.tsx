import { useRouter } from 'expo-router';
import { Plus, Trophy, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, StickyFooter } from '@/components/smiles/ui';
import {
  formatDayLabel,
  useSchedule,
  type Appointment,
} from '@/features/schedule/ScheduleContext';
import { WeekGrid } from '@/features/schedule/WeekGrid';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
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
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Расписание" onBack={goBack} />

      <View style={styles.controls}>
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
                        <Trophy size={12} color={tokens.color.dentistDeep} />
                        <Text style={styles.tenderBadgeText}>
                          из заявки{a.price ? ` · ${a.price.toLocaleString('ru-RU')} ₽` : ''}
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.manualBadgeText}>добавлено вручную</Text>
                    )}
                  </View>
                  <Pressable onPress={() => remove(a.id)} hitSlop={8} style={styles.removeBtn}>
                    <X size={16} color={tokens.color.textMuted} />
                  </Pressable>
                </View>
              ))}
            </View>
          ))}
          {days.length === 0 && (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Пока приёмов нет. Добавьте первую запись.</Text>
            </View>
          )}
        </ScrollView>
      )}

      <StickyFooter>
        <PillButton
          label="Добавить запись"
          variant="lime"
          iconLeft={<Plus size={20} color={tokens.color.white} />}
          onPress={() => router.push('/schedule/new')}
        />
      </StickyFooter>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },

  controls: { paddingHorizontal: 20, paddingBottom: 12, gap: 10 },
  toggle: {
    flexDirection: 'row',
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: 999,
    padding: 3,
    alignSelf: 'flex-start',
  },
  toggleBtn: {
    paddingHorizontal: 22,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleBtnActive: { backgroundColor: tokens.color.dentist },
  toggleText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.dentistDeep },
  toggleTextActive: { color: tokens.color.white },
  subtitle: { fontSize: 14, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 20 },

  weekWrap: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },

  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 20 },
  dayBlock: { gap: 10 },
  dayLabel: {
    fontSize: 16,
    fontFamily: fonts.extrabold,
    color: tokens.color.text,
    textTransform: 'capitalize',
  },
  appt: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  timeCol: { alignItems: 'center', width: 52, gap: 2 },
  time: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.dentistDeep },
  dur: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  apptBody: { flex: 1, gap: 4 },
  apptTitle: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text },
  apptPatient: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  tenderBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 2,
  },
  tenderBadgeText: { fontSize: 12, fontFamily: fonts.bold, color: tokens.color.dentistDeep },
  manualBadgeText: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted, marginTop: 2 },
  removeBtn: { padding: 4 },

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
