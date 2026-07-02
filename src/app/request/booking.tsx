import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useRequest } from '@/features/request/RequestContext';
import { getOfferPool } from '@/features/tender/offers';
import { tokens } from '@/theme/tokens';

export default function BookingScreen() {
  const router = useRouter();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const { reset } = useRequest();
  const offer = getOfferPool().find((o) => o.id === offerId);

  const prepayment = offer ? Math.round(offer.price * 0.2) : 0;

  function finish() {
    reset();
    router.replace('/patient');
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Врач выбран!</Text>
        <Text style={styles.subtitle}>{offer?.clinic}</Text>

        <View style={styles.card}>
          <Row label="Стоимость лечения" value={`${offer?.price.toLocaleString('ru-RU')} ₽`} />
          <Row label="Предоплата (20%)" value={`${prepayment.toLocaleString('ru-RU')} ₽`} highlight />
          <Row label="Визитов" value={`${offer?.visits}`} />
          <Row label="Гарантия" value={`${offer?.warrantyMonths} мес.`} />
        </View>

        <View style={styles.escrow}>
          <Text style={styles.escrowText}>
            🔒 Предоплата замораживается в безопасной сделке и перечисляется клинике
            только после первого приёма.
          </Text>
        </View>

        <Text style={styles.note}>
          Демо: оплата и бронирование имитированы. Дальше подключим реальную безопасную
          сделку и календарь клиники.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Button label={`Внести предоплату ${prepayment.toLocaleString('ru-RU')} ₽`} onPress={finish} />
        <Button label="На главную" variant="ghost" onPress={finish} />
      </View>
    </View>
  );
}

function Row({ label, value, highlight }: { label: string; value?: string; highlight?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, highlight && styles.rowValueHi]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, alignItems: 'center', gap: tokens.spacing.sm },
  checkCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: tokens.color.client,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: tokens.spacing.sm,
    ...tokens.shadow.card,
  },
  check: { color: tokens.color.ink, fontSize: 40, fontWeight: tokens.font.weightBold },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  subtitle: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted, marginBottom: tokens.spacing.md },
  card: {
    width: '100%',
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    gap: tokens.spacing.sm,
    ...tokens.shadow.card,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted },
  rowValue: { fontSize: tokens.font.sizeMd, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  rowValueHi: { color: tokens.color.brand, fontWeight: tokens.font.weightBold },
  escrow: {
    width: '100%',
    backgroundColor: tokens.color.brandLight,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    marginTop: tokens.spacing.md,
  },
  escrowText: { fontSize: tokens.font.sizeSm, color: tokens.color.brandDark, lineHeight: 20 },
  note: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, textAlign: 'center', marginTop: tokens.spacing.md, lineHeight: 18 },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border, gap: tokens.spacing.sm },
});
