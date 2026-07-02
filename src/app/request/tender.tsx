import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { getOfferPool, medianPrice, type Offer } from '@/features/tender/offers';
import { tokens } from '@/theme/tokens';

export default function TenderScreen() {
  const router = useRouter();
  const [offers, setOffers] = useState<Offer[]>([]);
  const pool = getOfferPool();

  // Имитируем поступление предложений от врачей по одному
  useEffect(() => {
    const timers = pool.map((offer, i) =>
      setTimeout(() => setOffers((prev) => [...prev, offer]), 900 * (i + 1))
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const sorted = [...offers].sort((a, b) => a.price - b.price);
  const median = medianPrice(offers);
  const waiting = offers.length < pool.length;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Подбираем варианты лечения</Text>
        <Text style={styles.subtitle}>
          Ваш обезличенный запрос отправлен врачам региона. Варианты лечения приходят в
          реальном времени.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{offers.length}</Text>
            <Text style={styles.statLabel}>вариантов</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{median ? `${median.toLocaleString('ru-RU')} ₽` : '—'}</Text>
            <Text style={styles.statLabel}>медиана цены</Text>
          </View>
        </View>

        {waiting && (
          <View style={styles.waiting}>
            <ActivityIndicator color={tokens.color.brand} />
            <Text style={styles.waitingText}>Ждём ещё варианты…</Text>
          </View>
        )}

        {sorted.map((o, idx) => (
          <View key={o.id} style={[styles.card, idx === 0 && styles.cardBest]}>
            {idx === 0 && <Text style={styles.bestBadge}>Выгодный вариант</Text>}
            <View style={styles.cardHead}>
              <Text style={styles.clinic}>{o.clinic}</Text>
              {o.verified && <Text style={styles.verified}>✓ проверен</Text>}
            </View>
            <Text style={styles.price}>{o.price.toLocaleString('ru-RU')} ₽</Text>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>★ {o.rating} ({o.reviews})</Text>
              <Text style={styles.meta}>{o.visits} визита · {o.durationDays} дн.</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>Гарантия {o.warrantyMonths} мес.</Text>
              <Text style={styles.meta}>{o.materials}</Text>
            </View>
            <Pressable onPress={() => router.push(`/doctor/${o.id}`)} hitSlop={6}>
              <Text style={styles.profileLink}>Профиль и отзывы врача ›</Text>
            </Pressable>
            <Pressable
              style={styles.chooseBtn}
              onPress={() =>
                router.push({ pathname: '/request/booking', params: { offerId: o.id } })
              }
            >
              <Text style={styles.chooseText}>Выбрать</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.md },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  subtitle: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 22 },
  statsRow: { flexDirection: 'row', gap: tokens.spacing.md, marginVertical: tokens.spacing.sm },
  statBox: {
    flex: 1,
    backgroundColor: tokens.color.clientSoft,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    alignItems: 'center',
    gap: 2,
  },
  statValue: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightBold, color: tokens.color.clientDeep },
  statLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  waiting: { flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, paddingVertical: tokens.spacing.sm },
  waitingText: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  card: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.lg,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  cardBest: { borderColor: tokens.color.client, backgroundColor: tokens.color.clientSoft },
  bestBadge: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.client,
    color: tokens.color.ink,
    fontSize: tokens.font.sizeXs,
    fontWeight: tokens.font.weightBold,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 2,
    borderRadius: tokens.radius.pill,
    overflow: 'hidden',
    marginBottom: tokens.spacing.xs,
  },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  clinic: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium, color: tokens.color.text, flex: 1 },
  verified: { fontSize: tokens.font.sizeXs, color: tokens.color.success, fontWeight: tokens.font.weightMedium },
  price: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  meta: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  profileLink: {
    fontSize: tokens.font.sizeSm,
    color: tokens.color.infoDeep,
    fontWeight: tokens.font.weightMedium,
    marginTop: tokens.spacing.xs,
  },
  chooseBtn: {
    marginTop: tokens.spacing.sm,
    backgroundColor: tokens.color.client,
    borderRadius: tokens.radius.pill,
    paddingVertical: tokens.spacing.sm + 2,
    alignItems: 'center',
  },
  chooseText: { color: tokens.color.ink, fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium },
});
