import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { PAIN_COMPLAINTS, URGENT_DOCTORS, type UrgentDoctor } from '@/features/emergency/urgentDoctors';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

const DANGER = tokens.color.danger;

export default function EmergencyScreen() {
  const goBack = useBackTo('/');
  const [phase, setPhase] = useState<'form' | 'results' | 'booked'>('form');
  const [complaint, setComplaint] = useState<string>();
  const [description, setDescription] = useState('');
  const [booked, setBooked] = useState<UrgentDoctor>();

  if (phase === 'booked' && booked) {
    return (
      <View style={styles.center}>
        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.successTitle}>Вы записаны на срочный приём</Text>
        <Text style={styles.muted}>{booked.name}</Text>
        <Text style={styles.slot}>{booked.nextSlot} · {booked.clinic}</Text>
        <Text style={styles.mutedSmall}>
          Клиника предупреждена, что случай срочный. Вам придёт напоминание и маршрут.
        </Text>
        <Button label="На главную" onPress={goBack} />
      </View>
    );
  }

  if (phase === 'results') {
    return (
      <View style={styles.screen}>
        <View style={styles.headerUrgent}>
          <Pressable onPress={() => setPhase('form')} hitSlop={12}>
            <Text style={styles.backLight}>‹ Назад</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Ближайшие врачи сейчас</Text>
          <Text style={styles.headerSub}>Принимают сегодня · приоритетная обработка</Text>
        </View>
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {URGENT_DOCTORS.map((d) => (
            <View key={d.id} style={styles.docCard}>
              <View style={styles.docHead}>
                <Text style={styles.docName}>{d.name}</Text>
                <Text style={styles.docRating}>★ {d.rating}</Text>
              </View>
              <Text style={styles.docClinic}>{d.clinic}</Text>
              <View style={styles.docMeta}>
                <Text style={styles.metaPin}>📍 {d.distanceKm} км · {d.etaMin} мин</Text>
                <Text style={styles.slotChip}>{d.nextSlot}</Text>
              </View>
              <Pressable
                style={styles.urgentBtn}
                onPress={() => {
                  setBooked(d);
                  setPhase('booked');
                }}
              >
                <Text style={styles.urgentBtnText}>Записаться срочно</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // phase === 'form'
  return (
    <View style={styles.screen}>
      <View style={styles.headerUrgent}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.backLight}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.headerTitle}>🚨 Острая боль</Text>
        <Text style={styles.headerSub}>Быстро подберём врача, который примет вас сегодня.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Что случилось?</Text>
        <View style={styles.grid}>
          {PAIN_COMPLAINTS.map((c) => {
            const active = c.id === complaint;
            return (
              <Pressable
                key={c.id}
                onPress={() => setComplaint(c.id)}
                style={[styles.card, active && styles.cardActive]}
              >
                <Text style={styles.emoji}>{c.emoji}</Text>
                <Text style={[styles.cardLabel, active && styles.cardLabelActive]}>{c.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Коротко опишите (необязательно)</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Например: сильно болит нижний зуб справа, опухла щека"
          placeholderTextColor={tokens.color.textMuted}
          multiline
          textAlignVertical="top"
          style={styles.input}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Найти врача сейчас"
          tone="danger"
          disabled={!complaint}
          onPress={() => setPhase('results')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  center: { flex: 1, backgroundColor: tokens.color.background, alignItems: 'center', justifyContent: 'center', gap: tokens.spacing.sm, padding: tokens.spacing.lg },

  headerUrgent: {
    backgroundColor: DANGER,
    paddingTop: tokens.spacing.xxl,
    paddingBottom: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.lg,
    gap: tokens.spacing.xs,
  },
  backLight: { fontSize: tokens.font.sizeMd, color: 'rgba(255,255,255,0.9)', fontWeight: tokens.font.weightMedium },
  headerTitle: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.white },
  headerSub: { fontSize: tokens.font.sizeSm, color: 'rgba(255,255,255,0.9)', lineHeight: 20 },

  formContent: { padding: tokens.spacing.lg, gap: tokens.spacing.sm },
  label: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginTop: tokens.spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: tokens.spacing.sm },
  card: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.md,
    alignItems: 'center',
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  cardActive: { borderColor: DANGER, backgroundColor: tokens.color.dangerSoft },
  emoji: { fontSize: 26 },
  cardLabel: { fontSize: tokens.font.sizeSm, color: tokens.color.text, textAlign: 'center', fontWeight: tokens.font.weightMedium },
  cardLabelActive: { color: DANGER },
  input: {
    minHeight: 90,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    padding: tokens.spacing.md,
    fontSize: tokens.font.sizeMd,
    color: tokens.color.text,
  },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },

  list: { padding: tokens.spacing.lg, gap: tokens.spacing.md },
  docCard: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  docHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  docName: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  docRating: { fontSize: tokens.font.sizeSm, color: tokens.color.clientDeep, fontWeight: tokens.font.weightBold },
  docClinic: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  docMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: tokens.spacing.xs },
  metaPin: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  slotChip: {
    fontSize: tokens.font.sizeXs,
    color: DANGER,
    fontWeight: tokens.font.weightBold,
    backgroundColor: tokens.color.dangerSoft,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 3,
    borderRadius: tokens.radius.pill,
    overflow: 'hidden',
  },
  urgentBtn: { marginTop: tokens.spacing.sm, backgroundColor: DANGER, borderRadius: tokens.radius.pill, paddingVertical: tokens.spacing.sm + 2, alignItems: 'center' },
  urgentBtnText: { color: tokens.color.white, fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium },

  checkCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: tokens.color.success, alignItems: 'center', justifyContent: 'center' },
  check: { color: tokens.color.white, fontSize: 38, fontWeight: tokens.font.weightBold },
  successTitle: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text, textAlign: 'center' },
  muted: { fontSize: tokens.font.sizeMd, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  slot: { fontSize: tokens.font.sizeMd, color: DANGER, fontWeight: tokens.font.weightBold },
  mutedSmall: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, textAlign: 'center', marginVertical: tokens.spacing.sm, lineHeight: 20 },
});
