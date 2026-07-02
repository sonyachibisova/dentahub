import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { getDoctor, RATING_CRITERIA } from '@/features/doctors/doctors';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

export default function DoctorProfileScreen() {
  const router = useRouter();
  const goBack = useBackTo('/patient');
  const { id } = useLocalSearchParams<{ id: string }>();
  const doc = getDoctor(id);

  if (!doc) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Профиль не найден.</Text>
        <Button label="Назад" variant="ghost" onPress={goBack} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <View style={styles.headRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{doc.name.split(' ')[0][0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{doc.name}</Text>
            <Text style={styles.spec}>{doc.specialization}</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingBig}>★ {doc.rating}</Text>
              <Text style={styles.reviewsCount}>{doc.reviewsCount} отзывов</Text>
              {doc.verified && <Text style={styles.verified}>✓ проверен</Text>}
            </View>
          </View>
        </View>

        <View style={styles.statsRow}>
          <Stat value={`${doc.experienceYears} лет`} label="стаж" />
          <Stat value={`${doc.proceduresCount}+`} label="процедур" />
          <Stat value={doc.responseTime} label="ответ" />
        </View>

        <Text style={styles.section}>Рейтинг по критериям</Text>
        <View style={styles.card}>
          {RATING_CRITERIA.map((c) => (
            <View key={c.key} style={styles.critRow}>
              <Text style={styles.critLabel}>{c.label}</Text>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${(doc.breakdown[c.key] / 5) * 100}%` }]} />
              </View>
              <Text style={styles.critVal}>{doc.breakdown[c.key].toFixed(1)}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>Квалификация и сертификаты</Text>
        <View style={styles.card}>
          {doc.certificates.map((c, i) => (
            <Text key={i} style={styles.certItem}>📜  {c}</Text>
          ))}
        </View>

        <Text style={styles.section}>Портфолио · до / после</Text>
        {doc.cases.map((c, i) => (
          <View key={i} style={styles.caseCard}>
            <Text style={styles.caseTitle}>{c.title}</Text>
            <Text style={styles.caseTag}>{c.tag}</Text>
            <View style={styles.baRow}>
              <View style={styles.baBox}>
                <Text style={styles.baLabel}>до</Text>
              </View>
              <Text style={styles.baArrow}>→</Text>
              <View style={[styles.baBox, styles.baBoxAfter]}>
                <Text style={[styles.baLabel, styles.baLabelAfter]}>после</Text>
              </View>
            </View>
          </View>
        ))}

        <Text style={styles.section}>Отзывы пациентов</Text>
        {doc.reviews.map((r, i) => (
          <View key={i} style={styles.reviewCard}>
            <View style={styles.reviewHead}>
              <Text style={styles.reviewAuthor}>{r.author}</Text>
              <Text style={styles.reviewStars}>{'★'.repeat(r.rating)}</Text>
            </View>
            <Text style={styles.reviewText}>{r.text}</Text>
            <Text style={styles.reviewDate}>{r.date}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Выбрать этого врача"
          onPress={() => router.push({ pathname: '/request/booking', params: { offerId: doc.id } })}
        />
      </View>
    </View>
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
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: tokens.spacing.md, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.brand, fontWeight: tokens.font.weightMedium, marginBottom: tokens.spacing.sm },

  headRow: { flexDirection: 'row', gap: tokens.spacing.md, alignItems: 'center' },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: tokens.color.client, alignItems: 'center', justifyContent: 'center', ...tokens.shadow.card },
  avatarText: { fontSize: 28, fontWeight: tokens.font.weightBold, color: tokens.color.ink },
  name: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  spec: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, marginTop: 4 },
  ratingBig: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.brand },
  reviewsCount: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  verified: { fontSize: tokens.font.sizeXs, color: tokens.color.success, fontWeight: tokens.font.weightMedium },

  statsRow: { flexDirection: 'row', gap: tokens.spacing.md, marginTop: tokens.spacing.md },
  statBox: { flex: 1, backgroundColor: tokens.color.clientSoft, borderRadius: tokens.radius.md, padding: tokens.spacing.md, alignItems: 'center', gap: 2 },
  statValue: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  statLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },

  section: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, marginTop: tokens.spacing.lg },
  card: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: tokens.spacing.sm, ...tokens.shadow.card },

  critRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm },
  critLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.text, width: 130 },
  barTrack: { flex: 1, height: 8, borderRadius: tokens.radius.pill, backgroundColor: tokens.color.surface, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: tokens.color.client, borderRadius: tokens.radius.pill },
  critVal: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, width: 24, textAlign: 'right' },

  certItem: { fontSize: tokens.font.sizeSm, color: tokens.color.text, lineHeight: 20 },

  caseCard: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: tokens.spacing.xs, marginTop: tokens.spacing.sm, ...tokens.shadow.card },
  caseTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  caseTag: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  baRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, marginTop: tokens.spacing.sm },
  baBox: { flex: 1, height: 72, borderRadius: tokens.radius.sm, backgroundColor: tokens.color.surface, alignItems: 'center', justifyContent: 'center' },
  baBoxAfter: { backgroundColor: tokens.color.client },
  baLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, textTransform: 'uppercase', fontWeight: tokens.font.weightMedium },
  baLabelAfter: { color: tokens.color.ink },
  baArrow: { fontSize: tokens.font.sizeLg, color: tokens.color.textMuted },

  reviewCard: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: 4, marginTop: tokens.spacing.sm, ...tokens.shadow.card },
  reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reviewAuthor: { fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  reviewStars: { fontSize: tokens.font.sizeSm, color: '#F59E0B' },
  reviewText: { fontSize: tokens.font.sizeSm, color: tokens.color.text, lineHeight: 20 },
  reviewDate: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },

  muted: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },
});
