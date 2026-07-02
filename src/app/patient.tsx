import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { usePatientProfile } from '@/features/profile/PatientProfileContext';
import { LOYALTY, REMINDERS } from '@/features/retention/retention';
import { useBackTo } from '@/hooks/useBackTo';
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
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={goBack} hitSlop={12} style={styles.backChip}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.title}>Здравствуйте 👋</Text>
        <Text style={styles.subtitle}>
          Опишите проблему и получите варианты лечения от врачей вашего региона.
        </Text>

        <Pressable style={styles.reminderBanner} onPress={() => router.push('/health')}>
          <View style={styles.reminderIconWrap}>
            <Text style={styles.reminderIcon}>{REMINDERS[0].icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.reminderText}>{REMINDERS[0].text}</Text>
            <Text style={styles.reminderDue}>{REMINDERS[0].due}</Text>
          </View>
          <Text style={styles.reminderArrow}>›</Text>
        </Pressable>

        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>🦷</Text>
          <Text style={styles.heroTitle}>Новая заявка</Text>
          <Text style={styles.heroText}>
            Выберите проблему, сделайте фото — AI даст предварительную оценку, а врачи
            предложат план и цену.
          </Text>
          <Button label="Создать заявку" variant="ink" onPress={() => router.push('/request/problem')} />
        </View>

        <Text style={styles.sectionTitle}>Медицинская карта</Text>
        <View style={styles.medCard}>
          <Text style={styles.medDesc}>
            Загрузите КТ или панорамный снимок — врач увидит его при рассмотрении заявки, и
            оценка будет точнее.
          </Text>
          {ctScan ? (
            <View style={styles.ctRow}>
              <Text style={styles.ctIcon}>🦴</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.ctName} numberOfLines={1}>{ctScan.name}</Text>
                <Text style={styles.ctStatus}>✓ Загружен · виден врачу</Text>
              </View>
              <Pressable onPress={removeCtScan} hitSlop={8}>
                <Text style={styles.ctRemove}>Удалить</Text>
              </Pressable>
            </View>
          ) : (
            <Button label="Загрузить КТ / снимок" variant="secondary" tone="info" onPress={uploadCt} />
          )}
          <Text style={styles.medNote}>🔒 Медицинские данные хранятся в защищённом виде.</Text>
        </View>

        <Pressable style={styles.healthCard} onPress={() => router.push('/health')}>
          <View style={{ flex: 1 }}>
            <Text style={styles.healthTitle}>💚 Моё здоровье</Text>
            <Text style={styles.healthSub}>
              История лечения, этапы, напоминания · {LOYALTY.points} баллов ({LOYALTY.tier})
            </Text>
          </View>
          <Text style={styles.healthArrow}>›</Text>
        </Pressable>

        <Pressable style={styles.mapCard} onPress={() => router.push('/map')}>
          <View style={styles.mapIconWrap}>
            <Text style={styles.mapIcon}>🗺️</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.mapTitle}>Клиники рядом на карте</Text>
            <Text style={styles.mapSub}>Фильтр по расстоянию, загруженность, маршрут</Text>
          </View>
          <Text style={styles.mapArrow}>›</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Мои заявки</Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>Пока заявок нет. Создайте первую выше.</Text>
        </View>
      </ScrollView>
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
  subtitle: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted, lineHeight: 24 },
  heroCard: {
    backgroundColor: tokens.color.client,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.lg,
    gap: tokens.spacing.sm,
    marginTop: tokens.spacing.md,
    ...tokens.shadow.card,
  },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  heroText: { fontSize: tokens.font.sizeSm, color: tokens.color.ink, opacity: 0.75, lineHeight: 22, marginBottom: tokens.spacing.sm },
  sectionTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginTop: tokens.spacing.lg },
  medCard: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    gap: tokens.spacing.sm,
    ...tokens.shadow.card,
  },
  medDesc: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 20 },
  ctRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, backgroundColor: tokens.color.infoSoft, borderRadius: tokens.radius.sm, padding: tokens.spacing.sm },
  ctIcon: { fontSize: 24 },
  ctName: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  ctStatus: { fontSize: tokens.font.sizeXs, color: tokens.color.infoDeep },
  ctRemove: { fontSize: tokens.font.sizeSm, color: tokens.color.danger, fontWeight: tokens.font.weightMedium },
  medNote: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  reminderBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    backgroundColor: tokens.color.clientSoft,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    marginTop: tokens.spacing.xs,
  },
  reminderIconWrap: {
    width: 40,
    height: 40,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderIcon: { fontSize: 20 },
  reminderText: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  reminderDue: { fontSize: tokens.font.sizeXs, color: tokens.color.clientDeep },
  reminderArrow: { fontSize: tokens.font.sizeXl, color: tokens.color.clientDeep },
  healthCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.color.clientSoft,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    marginTop: tokens.spacing.sm,
  },
  healthTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.clientDeep },
  healthSub: { fontSize: tokens.font.sizeXs, color: tokens.color.clientDeep, marginTop: 2 },
  healthArrow: { fontSize: tokens.font.sizeXl, color: tokens.color.clientDeep },
  mapCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    backgroundColor: tokens.color.infoSoft,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    marginTop: tokens.spacing.sm,
  },
  mapIconWrap: {
    width: 40,
    height: 40,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapIcon: { fontSize: 20 },
  mapTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.infoDeep },
  mapSub: { fontSize: tokens.font.sizeXs, color: tokens.color.infoDeep, opacity: 0.8, marginTop: 2 },
  mapArrow: { fontSize: tokens.font.sizeXl, color: tokens.color.infoDeep },
  emptyCard: {
    backgroundColor: tokens.color.background,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: tokens.color.border,
    padding: tokens.spacing.lg,
    alignItems: 'center',
  },
  emptyText: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
});
