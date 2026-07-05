import { Check, MapPin } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, PillButton, Stars, StickyFooter } from '@/components/smiles/ui';
import {
  PAIN_COMPLAINTS,
  URGENT_DOCTORS,
  type UrgentDoctor,
} from '@/features/emergency/urgentDoctors';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function EmergencyScreen() {
  const goBack = useBackTo('/');
  const [phase, setPhase] = useState<'form' | 'results' | 'booked'>('form');
  const [complaint, setComplaint] = useState<string>();
  const [description, setDescription] = useState('');
  const [booked, setBooked] = useState<UrgentDoctor>();

  if (phase === 'booked' && booked) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <View style={styles.doneWrap}>
          <View style={styles.successCircle}>
            <Check size={40} color={tokens.color.white} strokeWidth={3} />
          </View>
          <Text style={styles.doneTitle}>Вы записаны на срочный приём</Text>
          <Text style={styles.doneName}>{booked.name}</Text>
          <Text style={styles.doneSlot}>
            {booked.nextSlot} · {booked.clinic}
          </Text>
          <Text style={styles.doneNote}>
            Клиника предупреждена, что случай срочный. Вам придёт напоминание и маршрут.
          </Text>
        </View>
        <StickyFooter>
          <PillButton variant="success" label="На главную" onPress={goBack} />
        </StickyFooter>
      </SafeAreaView>
    );
  }

  if (phase === 'results') {
    return (
      <View style={styles.screen}>
        <SafeAreaView edges={['top']} style={styles.headerRed}>
          <View style={styles.headerRow}>
            <BackButton tone="light" onPress={() => setPhase('form')} />
            <View style={styles.flex1}>
              <Text style={styles.headerTitle}>Ближайшие врачи сейчас</Text>
              <Text style={styles.headerSub}>
                Принимают сегодня · приоритетная обработка
              </Text>
            </View>
          </View>
        </SafeAreaView>
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {URGENT_DOCTORS.map((d) => (
            <View key={d.id} style={styles.docCard}>
              <View style={styles.docHead}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{d.name.charAt(0)}</Text>
                </View>
                <View style={styles.flex1}>
                  <Text style={styles.docName}>{d.name}</Text>
                  <Text style={styles.docClinic}>{d.clinic}</Text>
                </View>
                <Stars rating={d.rating} />
              </View>
              <View style={styles.docMeta}>
                <View style={styles.metaPinRow}>
                  <MapPin size={16} color={tokens.color.textMuted} />
                  <Text style={styles.metaPin}>
                    {d.distanceKm} км · {d.etaMin} мин
                  </Text>
                </View>
                <Text style={styles.slotChip}>{d.nextSlot}</Text>
              </View>
              <Pressable
                style={({ pressed }) => [styles.urgentBtn, pressed && styles.pressed]}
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
      <SafeAreaView edges={['top']} style={styles.headerRed}>
        <View style={styles.headerRow}>
          <BackButton tone="light" onPress={goBack} />
          <View style={styles.flex1}>
            <Text style={styles.headerTitle}>🚨 Острая боль</Text>
            <Text style={styles.headerSub}>
              Быстро подберём врача, который примет вас сегодня.
            </Text>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.h2}>Что случилось?</Text>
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
                <Text style={styles.cardLabel}>{c.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.h2}>
          Коротко опишите <Text style={styles.optional}>(необязательно)</Text>
        </Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Например: резкая боль справа снизу, отдаёт в ухо…"
          placeholderTextColor={tokens.color.textMuted}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          style={styles.input}
        />
      </ScrollView>

      <StickyFooter>
        <PillButton
          variant="danger"
          label="Найти врача сейчас"
          disabled={!complaint}
          onPress={() => setPhase('results')}
        />
      </StickyFooter>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  headerRed: { backgroundColor: tokens.color.danger },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 20,
  },
  headerTitle: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.white },
  headerSub: {
    marginTop: 2,
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
  },

  formContent: { paddingHorizontal: 20, paddingVertical: 20 },
  h2: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.text, marginTop: 20 },
  optional: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  card: {
    width: '47.5%',
    flexGrow: 1,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
    gap: 8,
  },
  cardActive: { borderColor: tokens.color.danger, backgroundColor: 'rgba(239,68,68,0.05)' },
  emoji: { fontSize: 24 },
  cardLabel: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text, lineHeight: 18 },
  input: {
    marginTop: 12,
    minHeight: 92,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: tokens.color.text,
  },

  list: { paddingHorizontal: 20, paddingVertical: 16, gap: 12 },
  docCard: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  docHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: tokens.color.clientSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.client },
  docName: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  docClinic: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted, marginTop: 2 },
  docMeta: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaPinRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaPin: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  slotChip: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: tokens.color.danger,
    backgroundColor: 'rgba(239,68,68,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  urgentBtn: {
    marginTop: 12,
    borderRadius: 999,
    backgroundColor: tokens.color.danger,
    paddingVertical: 12,
    alignItems: 'center',
  },
  urgentBtnText: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.white },

  doneWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: tokens.color.success,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: tokens.color.success,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  doneTitle: {
    marginTop: 24,
    fontSize: 24,
    fontFamily: fonts.extrabold,
    color: tokens.color.text,
    textAlign: 'center',
  },
  doneName: { marginTop: 12, fontSize: 20, fontFamily: fonts.extrabold, color: tokens.color.client },
  doneSlot: { marginTop: 4, fontSize: 15, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  doneNote: {
    marginTop: 16,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: tokens.color.textMuted,
    textAlign: 'center',
  },
});
