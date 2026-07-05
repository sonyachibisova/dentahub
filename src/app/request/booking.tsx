import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Lock } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, StickyFooter } from '@/components/smiles/ui';
import { useRequest } from '@/features/request/RequestContext';
import { getOfferPool } from '@/features/tender/offers';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const fmt = (n: number) => n.toLocaleString('ru-RU');

export default function BookingScreen() {
  const router = useRouter();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const { reset } = useRequest();
  const offer = getOfferPool().find((o) => o.id === offerId);

  const prepay = offer ? Math.round(offer.price * 0.2) : 0;

  function finish() {
    reset();
    router.replace('/patient');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.successCircle}>
          <Check size={32} color={tokens.color.white} strokeWidth={3} />
        </View>
        <Text style={styles.title}>Врач выбран!</Text>
        <Text style={styles.subtitle}>{offer?.clinic}</Text>

        <View style={styles.card}>
          <Row label="Стоимость лечения" value={`${fmt(offer?.price ?? 0)} ₽`} />
          <View style={styles.divider} />
          <View style={styles.prepay}>
            <Text style={styles.prepayLabel}>Предоплата (20%)</Text>
            <Text style={styles.prepayValue}>{fmt(prepay)} ₽</Text>
          </View>
          <View style={styles.divider} />
          <Row label="Визитов" value={`${offer?.visits ?? '—'}`} />
          <Row label="Гарантия" value={`${offer?.warrantyMonths ?? '—'} мес.`} />
        </View>

        <View style={styles.escrow}>
          <Lock size={20} color={tokens.color.info} />
          <Text style={styles.escrowText}>
            Предоплата замораживается в безопасной сделке и перечисляется клинике только
            после первого приёма.
          </Text>
        </View>

        <Text style={styles.note}>
          Оплата и бронирование имитированы для демонстрации сценария.
        </Text>
      </ScrollView>

      <StickyFooter>
        <PillButton variant="mint" label={`Внести предоплату ${fmt(prepay)} ₽`} onPress={finish} />
        <Pressable
          onPress={finish}
          style={({ pressed }) => [styles.homeBtn, pressed && styles.pressed]}
        >
          <Text style={styles.homeBtnText}>На главную</Text>
        </Pressable>
      </StickyFooter>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 24, alignItems: 'center' },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  successCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: tokens.color.success,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: tokens.color.success,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  title: { marginTop: 16, fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text },
  subtitle: { marginTop: 4, fontSize: 15, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  card: {
    width: '100%',
    marginTop: 24,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 20,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  rowLabel: { fontSize: 15, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  rowValue: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  divider: { height: 1, backgroundColor: tokens.color.border, marginVertical: 12 },
  prepay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    backgroundColor: tokens.color.clientSoft,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  prepayLabel: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  prepayValue: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.client },

  escrow: {
    width: '100%',
    marginTop: 16,
    flexDirection: 'row',
    gap: 12,
    borderRadius: 24,
    backgroundColor: tokens.color.infoSoft,
    padding: 16,
  },
  escrowText: { flex: 1, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.text, lineHeight: 20 },

  note: {
    marginTop: 16,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: tokens.color.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },

  homeBtn: {
    marginTop: 12,
    height: 52,
    borderRadius: 999,
    backgroundColor: tokens.color.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeBtnText: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.text },
});
