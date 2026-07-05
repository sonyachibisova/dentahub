import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, StickyFooter } from '@/components/smiles/ui';
import { Select, type Option } from '@/components/ui/Select';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const DURATIONS = [30, 45, 60, 90];

function buildDateOptions(): Option[] {
  const opts: Option[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const value = d.toISOString().slice(0, 10);
    let label: string;
    if (i === 0) label = 'Сегодня';
    else if (i === 1) label = 'Завтра';
    else label = d.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' });
    opts.push({ value, label });
  }
  return opts;
}

function buildTimeOptions(): Option[] {
  const opts: Option[] = [];
  for (let h = 8; h <= 20; h++) {
    for (const m of [0, 30]) {
      const t = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      opts.push({ value: t, label: t });
    }
  }
  return opts;
}

export default function NewAppointment() {
  const goBack = useBackTo('/schedule');
  const { addManual } = useSchedule();

  const dateOptions = useMemo(buildDateOptions, []);
  const timeOptions = useMemo(buildTimeOptions, []);

  const [patient, setPatient] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(dateOptions[0].value);
  const [time, setTime] = useState('12:00');
  const [duration, setDuration] = useState(60);

  const valid = patient.trim() && title.trim() && date && time;

  function save() {
    addManual({ patient: patient.trim(), title: title.trim(), date, time, durationMin: duration });
    goBack();
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Новая запись" onBack={goBack} />
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Field label="Пациент">
            <TextInput
              value={patient}
              onChangeText={setPatient}
              placeholder="Имя или № карты"
              placeholderTextColor={tokens.color.textMuted}
              style={styles.input}
            />
          </Field>

          <Field label="Процедура">
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="например, Лечение пульпита"
              placeholderTextColor={tokens.color.textMuted}
              style={styles.input}
            />
          </Field>

          <View style={styles.row}>
            <Field label="Дата" flex>
              <Select value={date} options={dateOptions} onChange={setDate} />
            </Field>
            <Field label="Время" flex>
              <Select value={time} options={timeOptions} onChange={setTime} />
            </Field>
          </View>

          <Field label="Длительность">
            <View style={styles.durRow}>
              {DURATIONS.map((d) => {
                const active = d === duration;
                return (
                  <Pressable
                    key={d}
                    onPress={() => setDuration(d)}
                    style={[styles.durChip, active && styles.durChipActive]}
                  >
                    <Text style={[styles.durText, active && styles.durTextActive]}>{d} мин</Text>
                  </Pressable>
                );
              })}
            </View>
          </Field>
        </ScrollView>

        <StickyFooter>
          <PillButton
            label="Сохранить в расписание"
            variant="lime"
            disabled={!valid}
            onPress={save}
          />
        </StickyFooter>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, children, flex }: { label: string; children: React.ReactNode; flex?: boolean }) {
  return (
    <View style={[styles.field, flex && { flex: 1 }]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 16 },
  field: { gap: 8 },
  fieldLabel: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text },
  input: {
    backgroundColor: tokens.color.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: tokens.color.text,
  },
  row: { flexDirection: 'row', gap: 12, zIndex: 10 },
  durRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  durChip: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: tokens.color.dentistSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durChipActive: { backgroundColor: tokens.color.dentist },
  durText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.dentistDeep },
  durTextActive: { color: tokens.color.white },
});
