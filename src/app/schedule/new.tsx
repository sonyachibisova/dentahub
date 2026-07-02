import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Select, type Option } from '@/components/ui/Select';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { useBackTo } from '@/hooks/useBackTo';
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
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.title}>Новая запись</Text>

        <Field label="Пациент">
          <TextInput value={patient} onChangeText={setPatient} placeholder="Имя или № карты" placeholderTextColor={tokens.color.textMuted} style={styles.input} />
        </Field>

        <Field label="Процедура">
          <TextInput value={title} onChangeText={setTitle} placeholder="например, Лечение пульпита" placeholderTextColor={tokens.color.textMuted} style={styles.input} />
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
                <Pressable key={d} onPress={() => setDuration(d)} style={[styles.durChip, active && styles.durChipActive]}>
                  <Text style={[styles.durText, active && styles.durTextActive]}>{d} мин</Text>
                </Pressable>
              );
            })}
          </View>
        </Field>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="Сохранить в расписание" tone="dentist" disabled={!valid} onPress={save} />
      </View>
    </KeyboardAvoidingView>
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
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.md },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.dentistDeep, fontWeight: tokens.font.weightMedium },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginBottom: tokens.spacing.sm },
  field: { gap: tokens.spacing.xs },
  fieldLabel: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  input: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    padding: tokens.spacing.md,
    fontSize: tokens.font.sizeMd,
    color: tokens.color.text,
  },
  row: { flexDirection: 'row', gap: tokens.spacing.md, zIndex: 10 },
  durRow: { flexDirection: 'row', gap: tokens.spacing.sm, flexWrap: 'wrap' },
  durChip: {
    height: 38,
    paddingHorizontal: tokens.spacing.md,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.dentistSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durChipActive: { backgroundColor: tokens.color.dentist },
  durText: { fontSize: tokens.font.sizeSm, color: tokens.color.dentistDeep, fontWeight: tokens.font.weightMedium },
  durTextActive: { color: tokens.color.ink },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },
});
