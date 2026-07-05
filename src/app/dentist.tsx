import { useRouter } from 'expo-router';
import {
  CalendarDays,
  ChevronRight,
  FileText,
  Star,
  TrendingUp,
  Trophy,
  Wallet,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, SectionTitle } from '@/components/smiles/ui';
import { ToothMark } from '@/components/smiles/tooth';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { LOTS } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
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
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <BackButton onPress={goBack} />
          <View style={styles.toothBadge}>
            <ToothMark size={22} />
          </View>
        </View>

        <Text style={styles.h1}>Клиника «Дентал-Люкс»</Text>
        <View style={styles.scoreRow}>
          <View style={styles.scoreChip}>
            <Star size={13} color={tokens.color.white} fill={tokens.color.white} />
            <Text style={styles.score}>4.9</Text>
          </View>
          <Text style={styles.scoreMeta}>SMILES Score · сложность: высокий</Text>
        </View>
        <Pressable onPress={() => router.push('/doctor/o1')} hitSlop={6}>
          <Text style={styles.profileLink}>Смотреть мой профиль (как видит пациент) ›</Text>
        </Pressable>

        {/* Показатели */}
        <View style={styles.statsGrid}>
          <Stat icon={<FileText size={18} color={tokens.color.dentistDeep} />} value={`${newLots}`} label="новых заявок" accent />
          <Stat icon={<Trophy size={18} color={tokens.color.textMuted} />} value="12" label="выиграно за месяц" />
          <Stat icon={<TrendingUp size={18} color={tokens.color.textMuted} />} value="68%" label="загрузка расписания" />
          <Stat icon={<Wallet size={18} color={tokens.color.textMuted} />} value="284 500 ₽" label="оборот за месяц" />
        </View>

        {/* Заявки пациентов — hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>📋</Text>
          </View>
          <Text style={styles.heroTitle}>Заявки пациентов</Text>
          <Text style={styles.heroText}>
            {newLots} новых заявки в вашем регионе. Предложите план лечения, пока заявка
            открыта.
          </Text>
          <Pressable
            onPress={() => router.push('/tenders')}
            style={({ pressed }) => [styles.heroBtn, pressed && styles.pressed]}
          >
            <Text style={styles.heroBtnText}>Открыть заявки</Text>
          </Pressable>
        </View>

        {/* Расписание */}
        <View style={styles.section}>
          <SectionTitle>Моё расписание</SectionTitle>
          <Pressable
            onPress={() => router.push('/schedule')}
            style={({ pressed }) => [styles.navCard, pressed && styles.pressed]}
          >
            <View style={styles.navIcon}>
              <CalendarDays size={20} color={tokens.color.dentistDeep} />
            </View>
            <View style={styles.flex1}>
              <Text style={styles.navTitle}>
                {todayAppts.length > 0
                  ? `Сегодня ${todayAppts.length} приёма`
                  : 'Сегодня приёмов нет'}
              </Text>
              <Text style={styles.navSub}>
                {todayAppts.length > 0
                  ? `Ближайший в ${todayAppts[0].time} · выигранные заявки падают сюда автоматически`
                  : 'Добавьте запись — выигранные заявки падают сюда автоматически'}
              </Text>
            </View>
            <ChevronRight size={20} color={tokens.color.textMuted} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({
  icon,
  value,
  label,
  accent,
}: {
  icon: ReactNode;
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <View style={[styles.statBox, accent && styles.statBoxAccent]}>
      <View style={[styles.statIcon, accent && styles.statIconAccent]}>{icon}</View>
      <Text style={[styles.statValue, accent && styles.statValueAccent]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32 },
  flex1: { flex: 1 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 4,
  },
  toothBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: tokens.color.dentist,
    alignItems: 'center',
    justifyContent: 'center',
  },

  h1: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text, marginTop: 8 },
  scoreRow: { marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  scoreChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: tokens.color.dentist,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  score: { fontSize: 13, fontFamily: fonts.extrabold, color: tokens.color.white },
  scoreMeta: { flex: 1, fontSize: 13, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  profileLink: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: fonts.bold,
    color: tokens.color.dentistDeep,
  },

  statsGrid: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statBox: {
    width: '47%',
    flexGrow: 1,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  statBoxAccent: { backgroundColor: tokens.color.dentistSoft, borderColor: tokens.color.dentistSoft },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: tokens.color.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statIconAccent: { backgroundColor: tokens.color.white },
  statValue: { fontSize: 22, fontFamily: fonts.extrabold, color: tokens.color.text },
  statValueAccent: { color: tokens.color.dentistDeep },
  statLabel: { marginTop: 2, fontSize: 13, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  hero: {
    marginTop: 24,
    borderRadius: 28,
    backgroundColor: tokens.color.dentist,
    padding: 24,
    shadowColor: tokens.color.dentist,
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 28 },
  heroTitle: { marginTop: 16, fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.white },
  heroText: {
    marginTop: 8,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.95)',
  },
  heroBtn: {
    marginTop: 20,
    height: 52,
    borderRadius: 999,
    backgroundColor: tokens.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBtnText: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.dentistDeep },

  section: { marginTop: 24 },
  navCard: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  navIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: tokens.color.dentistSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  navSub: {
    marginTop: 2,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
    color: tokens.color.textMuted,
  },
});
