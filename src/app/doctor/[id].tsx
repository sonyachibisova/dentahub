import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowRight, BadgeCheck, ScrollText } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, SectionTitle, Stars, StickyFooter } from '@/components/smiles/ui';
import { getDoctor, RATING_CRITERIA } from '@/features/doctors/doctors';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function DoctorProfileScreen() {
  const router = useRouter();
  const goBack = useBackTo('/patient');
  const { id } = useLocalSearchParams<{ id: string }>();
  const doc = getDoctor(id);

  if (!doc) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScreenHeader title="Профиль врача" onBack={goBack} />
        <View style={styles.center}>
          <Text style={styles.muted}>Профиль не найден.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Профиль врача" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{doc.name.split(' ')[0][0]}</Text>
          </View>
          <View style={styles.flex1}>
            <Text style={styles.name}>{doc.name}</Text>
            <Text style={styles.spec}>{doc.specialization}</Text>
            <View style={styles.ratingRow}>
              <Stars rating={doc.rating} />
              <Text style={styles.dot}> · {doc.reviewsCount} отзывов</Text>
              {doc.verified && (
                <View style={styles.verifiedRow}>
                  <BadgeCheck size={16} color={tokens.color.info} />
                  <Text style={styles.verifiedText}>проверен</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.statsRow}>
          <Stat value={`${doc.experienceYears}`} label="стаж (лет)" />
          <Stat value={`${doc.proceduresCount}+`} label="процедур" />
          <Stat value={doc.responseTime} label="скорость ответа" />
        </View>

        <SectionTitle style={styles.section}>Рейтинг по критериям</SectionTitle>
        <View style={styles.card}>
          {RATING_CRITERIA.map((c) => (
            <View key={c.key} style={styles.critBlock}>
              <View style={styles.critTop}>
                <Text style={styles.critLabel}>{c.label}</Text>
                <Text style={styles.critVal}>{doc.breakdown[c.key].toFixed(1)}</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${(doc.breakdown[c.key] / 5) * 100}%` }]} />
              </View>
            </View>
          ))}
        </View>

        <SectionTitle style={styles.section}>Квалификация и сертификаты</SectionTitle>
        <View style={styles.list}>
          {doc.certificates.map((c, i) => (
            <View key={i} style={styles.certItem}>
              <ScrollText size={16} color={tokens.color.info} />
              <Text style={styles.certText}>{c}</Text>
            </View>
          ))}
        </View>

        <SectionTitle style={styles.section}>Портфолио · до / после</SectionTitle>
        <View style={styles.stack}>
          {doc.cases.map((c, i) => (
            <View key={i} style={styles.caseCard}>
              <Text style={styles.caseTitle}>{c.title}</Text>
              <Text style={styles.caseTag}>{c.tag}</Text>
              <View style={styles.baRow}>
                <View style={styles.baItem}>
                  <View style={[styles.baBox, { backgroundColor: tokens.color.warningSoft }]}>
                    <Text style={styles.baEmoji}>🦷</Text>
                  </View>
                  <Text style={styles.baLabel}>до</Text>
                </View>
                <View style={styles.baItem}>
                  <View style={[styles.baBox, { backgroundColor: tokens.color.clientSoft }]}>
                    <Text style={styles.baEmoji}>🦷</Text>
                  </View>
                  <Text style={styles.baLabel}>после</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <SectionTitle style={styles.section}>Отзывы пациентов</SectionTitle>
        <View style={styles.stack}>
          {doc.reviews.map((r, i) => (
            <View key={i} style={styles.reviewCard}>
              <View style={styles.reviewHead}>
                <Text style={styles.reviewAuthor}>{r.author}</Text>
                <Text style={styles.reviewDate}>{r.date}</Text>
              </View>
              <Text style={styles.reviewStars}>{'★'.repeat(r.rating)}</Text>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <StickyFooter>
        <PillButton
          label="Выбрать этого врача"
          iconRight={<ArrowRight size={20} color={tokens.color.white} />}
          onPress={() =>
            router.push({ pathname: '/request/booking', params: { offerId: doc.id } })
          }
        />
      </StickyFooter>
    </SafeAreaView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  muted: { fontSize: 15, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  flex1: { flex: 1 },

  headRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: tokens.color.clientSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 26, fontFamily: fonts.extrabold, color: tokens.color.client },
  name: { fontSize: 20, fontFamily: fonts.extrabold, color: tokens.color.text },
  spec: { marginTop: 2, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  ratingRow: { marginTop: 4, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  dot: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  verifiedRow: { flexDirection: 'row', alignItems: 'center', gap: 2, marginLeft: 6 },
  verifiedText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.info },

  statsRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  statBox: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: tokens.color.white,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statValue: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.text },
  statLabel: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: tokens.color.textMuted,
    textAlign: 'center',
    lineHeight: 15,
  },

  section: { marginTop: 24, marginBottom: 12 },
  card: {
    borderRadius: 24,
    backgroundColor: tokens.color.white,
    padding: 16,
    gap: 12,
  },
  critBlock: {},
  critTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  critLabel: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.textMuted },
  critVal: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text },
  barTrack: {
    marginTop: 4,
    height: 8,
    borderRadius: 999,
    backgroundColor: tokens.color.surface,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 999, backgroundColor: tokens.color.client },

  list: { gap: 8 },
  certItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 24,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  certText: { flex: 1, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.text, lineHeight: 20 },

  stack: { gap: 12 },
  caseCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  caseTitle: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text },
  caseTag: { marginTop: 2, fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  baRow: { marginTop: 12, flexDirection: 'row', gap: 12 },
  baItem: { flex: 1 },
  baBox: {
    aspectRatio: 16 / 9,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  baEmoji: { fontSize: 24 },
  baLabel: {
    marginTop: 4,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.bold,
    color: tokens.color.textMuted,
  },

  reviewCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewAuthor: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  reviewDate: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  reviewStars: { marginTop: 4, fontSize: 14, color: '#FBBF24' },
  reviewText: { marginTop: 4, fontSize: 14, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 20 },
});
