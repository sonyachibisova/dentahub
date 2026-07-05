import { useRouter } from 'expo-router';
import { BadgeCheck, ChevronRight } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader, Stars } from '@/components/smiles/ui';
import { getOfferPool, medianPrice, type Offer } from '@/features/tender/offers';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const fmt = (n: number) => n.toLocaleString('ru-RU');

export default function TenderScreen() {
  const router = useRouter();
  const goBack = useBackTo('/request/analysis');
  const [offers, setOffers] = useState<Offer[]>([]);
  const pool = getOfferPool();

  useEffect(() => {
    const timers = pool.map((offer, i) =>
      setTimeout(() => setOffers((prev) => [...prev, offer]), 900 * (i + 1))
    );
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sorted = [...offers].sort((a, b) => a.price - b.price);
  const median = medianPrice(pool);
  const waiting = offers.length < pool.length;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Подбираем варианты лечения" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>
          Ваш обезличенный запрос отправлен врачам региона. Варианты лечения приходят в
          реальном времени.
        </Text>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: tokens.color.clientSoft }]}>
            <Text style={[styles.statValue, { color: tokens.color.client }]}>{pool.length}</Text>
            <Text style={styles.statLabel}>вариантов</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: tokens.color.infoSoft }]}>
            <Text style={[styles.statValue, { color: tokens.color.info }]}>
              {median ? `${fmt(median)} ₽` : '—'}
            </Text>
            <Text style={styles.statLabel}>медиана цены</Text>
          </View>
        </View>

        <View style={styles.stack}>
          {sorted.map((o, idx) => {
            const best = idx === 0;
            return (
              <View key={o.id} style={[styles.card, best ? styles.cardBest : styles.cardPlain]}>
                {best && (
                  <View style={styles.bestBadge}>
                    <Text style={styles.bestBadgeText}>Выгодный вариант</Text>
                  </View>
                )}
                <View style={styles.cardHead}>
                  <View style={styles.flex1}>
                    <View style={styles.clinicRow}>
                      <Text style={styles.clinic}>{o.clinic}</Text>
                      {o.verified && <BadgeCheck size={16} color={tokens.color.info} />}
                    </View>
                    <View style={styles.ratingRow}>
                      <Stars rating={o.rating} />
                      <Text style={styles.reviews}> ({o.reviews})</Text>
                    </View>
                  </View>
                  <Text style={styles.price}>{fmt(o.price)} ₽</Text>
                </View>

                <View style={styles.chips}>
                  <Text style={styles.chip}>
                    {o.visits} визита · {o.durationDays} дн.
                  </Text>
                  <Text style={styles.chip}>Гарантия {o.warrantyMonths} мес.</Text>
                  <Text style={styles.chip}>{o.materials}</Text>
                </View>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.profileLink}
                    hitSlop={6}
                    onPress={() => router.push(`/doctor/${o.id}`)}
                  >
                    <Text style={styles.profileLinkText}>Профиль и отзывы врача</Text>
                    <ChevronRight size={16} color={tokens.color.info} />
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [styles.chooseBtn, pressed && styles.pressed]}
                    onPress={() =>
                      router.push({ pathname: '/request/booking', params: { offerId: o.id } })
                    }
                  >
                    <Text style={styles.chooseText}>Выбрать</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}

          {waiting && (
            <View style={styles.waiting}>
              <ActivityIndicator color={tokens.color.info} />
              <Text style={styles.waitingText}>Ждём ещё варианты…</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  flex1: { flex: 1 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  subtitle: { fontSize: 14, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 20 },

  statsRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  statBox: { flex: 1, borderRadius: 24, padding: 16 },
  statValue: { fontSize: 24, fontFamily: fonts.extrabold },
  statLabel: { marginTop: 2, fontSize: 14, fontFamily: fonts.bold, color: tokens.color.textMuted },

  stack: { marginTop: 20, gap: 12 },
  card: {
    borderRadius: 28,
    borderWidth: 2,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  cardPlain: { borderColor: tokens.color.border },
  cardBest: { borderColor: tokens.color.client },
  bestBadge: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.client,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 8,
  },
  bestBadgeText: { fontSize: 12, fontFamily: fonts.extrabold, color: tokens.color.white },

  cardHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  clinicRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  clinic: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  reviews: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  price: { fontSize: 20, fontFamily: fonts.extrabold, color: tokens.color.text },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  chip: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: tokens.color.textMuted,
    backgroundColor: tokens.color.surface,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    overflow: 'hidden',
  },

  actions: { marginTop: 16, flexDirection: 'row', alignItems: 'center' },
  profileLink: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  profileLinkText: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.info },
  chooseBtn: {
    marginLeft: 'auto',
    borderRadius: 999,
    backgroundColor: tokens.color.info,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  chooseText: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.white },

  waiting: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 24,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: tokens.color.border,
    backgroundColor: 'rgba(255,255,255,0.6)',
    paddingVertical: 16,
  },
  waitingText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.textMuted },
});
