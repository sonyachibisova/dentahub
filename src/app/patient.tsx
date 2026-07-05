import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import {
  ChevronRight,
  Clock3,
  FileText,
  HeartPulse,
  Lock,
  Map as MapIcon,
  Trash2,
  Upload,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ToothMark } from '@/components/smiles/tooth';
import { BackButton, SectionTitle } from '@/components/smiles/ui';
import { usePatientProfile } from '@/features/profile/PatientProfileContext';
import { LOYALTY, REMINDERS } from '@/features/retention/retention';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function PatientHome() {
  const router = useRouter();
  const goBack = useBackTo('/');
  const { ctScan, setCtScan, removeCtScan } = usePatientProfile();

  async function uploadCt() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled) {
      const a = result.assets[0];
      setCtScan({ uri: a.uri, name: a.fileName ?? 'КТ-снимок.jpg' });
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <BackButton onPress={goBack} />
          <View style={styles.toothBadge}>
            <ToothMark size={22} />
          </View>
        </View>

        <Text style={styles.h1}>Здравствуйте 👋</Text>
        <Text style={styles.subtitle}>
          Опишите проблему и получите варианты лечения от врачей вашего региона.
        </Text>

        {/* Напоминание */}
        <Pressable
          onPress={() => router.push('/health')}
          style={({ pressed }) => [styles.reminder, pressed && styles.pressed]}
        >
          <View style={styles.reminderIcon}>
            <Clock3 size={20} color={tokens.color.warning} />
          </View>
          <View style={styles.flex1}>
            <Text style={styles.reminderTitle}>{REMINDERS[0].text}</Text>
            <Text style={styles.reminderSub}>{REMINDERS[0].due}</Text>
          </View>
          <ChevronRight size={20} color={tokens.color.warning} />
        </Pressable>

        {/* Новая заявка */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Text style={styles.heroEmoji}>🦷</Text>
          </View>
          <Text style={styles.heroTitle}>Новая заявка</Text>
          <Text style={styles.heroText}>
            Выберите проблему, сделайте фото — AI даст предварительную оценку, а врачи
            предложат план и цену.
          </Text>
          <Pressable
            onPress={() => router.push('/request/problem')}
            style={({ pressed }) => [styles.heroBtn, pressed && styles.pressed]}
          >
            <Text style={styles.heroBtnText}>Создать заявку</Text>
          </Pressable>
        </View>

        {/* Медицинская карта */}
        <View style={styles.section}>
          <SectionTitle>Медицинская карта</SectionTitle>
          <Text style={styles.sectionDesc}>
            Загрузите КТ или панорамный снимок — врач увидит его при рассмотрении заявки,
            и оценка будет точнее.
          </Text>
          {!ctScan ? (
            <Pressable
              onPress={uploadCt}
              style={({ pressed }) => [styles.upload, pressed && styles.pressed]}
            >
              <Upload size={20} color={tokens.color.info} />
              <Text style={styles.uploadText}>Загрузить КТ / снимок</Text>
            </Pressable>
          ) : (
            <View style={styles.scanRow}>
              <View style={styles.scanIcon}>
                <FileText size={20} color={tokens.color.info} />
              </View>
              <View style={styles.flex1}>
                <Text style={styles.scanName} numberOfLines={1}>
                  {ctScan.name}
                </Text>
                <Text style={styles.scanStatus}>✓ Загружен · виден врачу</Text>
              </View>
              <Pressable onPress={removeCtScan} hitSlop={8} style={styles.scanRemove}>
                <Trash2 size={16} color={tokens.color.danger} />
                <Text style={styles.scanRemoveText}>Удалить</Text>
              </Pressable>
            </View>
          )}
          <View style={styles.noteRow}>
            <Lock size={14} color={tokens.color.textMuted} />
            <Text style={styles.note}>Медицинские данные хранятся в защищённом виде.</Text>
          </View>
        </View>

        {/* Навигационные карточки */}
        <View style={styles.navCards}>
          <NavCard
            tone={tokens.color.clientSoft}
            icon={<HeartPulse size={20} color={tokens.color.client} />}
            title="Моё здоровье"
            subtitle={`История лечения, этапы, напоминания · ${LOYALTY.points} баллов (${LOYALTY.tier})`}
            onPress={() => router.push('/health')}
          />
          <NavCard
            tone={tokens.color.infoSoft}
            icon={<MapIcon size={20} color={tokens.color.info} />}
            title="Клиники рядом на карте"
            subtitle="Фильтр по расстоянию, загруженность, маршрут"
            onPress={() => router.push('/map')}
          />
        </View>

        {/* Мои заявки */}
        <View style={styles.section}>
          <SectionTitle>Мои заявки</SectionTitle>
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Пока заявок нет. Создайте первую выше.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function NavCard({
  tone,
  icon,
  title,
  subtitle,
  onPress,
}: {
  tone: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.navCard, pressed && styles.pressed]}
    >
      <View style={[styles.navIcon, { backgroundColor: tone }]}>{icon}</View>
      <View style={styles.flex1}>
        <Text style={styles.navTitle}>{title}</Text>
        <Text style={styles.navSub}>{subtitle}</Text>
      </View>
      <ChevronRight size={20} color={tokens.color.textMuted} />
    </Pressable>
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
    backgroundColor: tokens.color.info,
    alignItems: 'center',
    justifyContent: 'center',
  },

  h1: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text, marginTop: 8 },
  subtitle: {
    marginTop: 4,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: tokens.color.textMuted,
  },

  reminder: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 28,
    backgroundColor: tokens.color.warningSoft,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  reminderIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: tokens.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderTitle: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  reminderSub: { fontSize: 13, fontFamily: fonts.semibold, color: tokens.color.textMuted, marginTop: 2 },

  hero: {
    marginTop: 16,
    borderRadius: 28,
    backgroundColor: tokens.color.client,
    padding: 24,
    shadowColor: tokens.color.client,
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: { fontSize: 30 },
  heroTitle: { marginTop: 16, fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.white },
  heroText: {
    marginTop: 8,
    fontSize: 15,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.92)',
  },
  heroBtn: {
    marginTop: 20,
    height: 52,
    borderRadius: 999,
    backgroundColor: tokens.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBtnText: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.client },

  section: { marginTop: 24 },
  sectionDesc: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 20,
    color: tokens.color.textMuted,
  },

  upload: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(59,130,246,0.4)',
    backgroundColor: 'rgba(219,234,254,0.5)',
    paddingVertical: 16,
  },
  uploadText: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.info },
  scanRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  scanIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: tokens.color.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanName: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text },
  scanStatus: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.success, marginTop: 2 },
  scanRemove: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  scanRemoveText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.danger },

  noteRow: { marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 6 },
  note: { fontSize: 12, fontFamily: fonts.regular, color: tokens.color.textMuted },

  navCards: { marginTop: 24, gap: 12 },
  navCard: {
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  navSub: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 18,
    color: tokens.color.textMuted,
    marginTop: 2,
  },

  empty: {
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: tokens.color.border,
    backgroundColor: 'rgba(241,245,251,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted, textAlign: 'center' },
});
