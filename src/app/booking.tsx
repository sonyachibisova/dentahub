import { useRouter } from 'expo-router';
import { Check, CreditCard, Lock, Star } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { ToothOutline } from '@/components/smiles/front-icons';
import { front } from '@/theme/front';

const f = front.color;

/** Оплата / бронирование — перенос макета «фронт/smiles-booking.html» 1-в-1. */
export default function BookingScreen() {
  const router = useRouter();

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.success}>
          <View style={styles.chip}>
            <Check size={15} color={f.greenText} strokeWidth={2.5} />
            <Text style={styles.chipText}>Врач выбран</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* clinic mini card */}
          <View style={styles.clinic}>
            <View style={styles.logo}>
              <ToothOutline size={26} color={f.blue} strokeWidth={2} />
            </View>
            <View style={styles.flex1}>
              <Text style={styles.clinicName}>Клиника «Витастом»</Text>
              <View style={styles.clinicSub}>
                <Star size={13} color={f.star} fill={f.star} strokeWidth={2} />
                <Text style={styles.clinicSubText}>4.5 · 1 визит · гарантия 12 мес.</Text>
              </View>
            </View>
          </View>

          {/* stepper */}
          <View style={styles.steps}>
            <Step state="done" label="Выбор" />
            <View style={[styles.bar, styles.barOn]} />
            <Step state="now" label="Оплата" num="2" />
            <View style={[styles.bar, styles.barOff]} />
            <Step state="next" label="Приём" num="3" muted />
          </View>

          {/* receipt */}
          <View style={styles.receipt}>
            <View style={styles.rows}>
              <View style={[styles.row, styles.rowBorder]}>
                <Text style={styles.rowLabel}>Стоимость лечения</Text>
                <Text style={styles.rowVal}>17 900 ₽</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Остаток после приёма</Text>
                <Text style={[styles.rowVal, styles.rowValMut]}>14 320 ₽</Text>
              </View>
            </View>
            <View style={styles.pre}>
              <Text style={styles.preT}>Предоплата сейчас (20%)</Text>
              <Text style={styles.preA}>3 580 ₽</Text>
            </View>
          </View>

          <View style={styles.escrow}>
            <Lock size={15} color={f.noteText} strokeWidth={2} />
            <Text style={styles.escrowText}>
              Безопасная сделка — деньги клинике только после приёма
            </Text>
          </View>
          <Text style={styles.demo}>Оплата и бронирование имитированы для демонстрации.</Text>
        </ScrollView>

        <View style={styles.foot}>
          <Pressable
            style={({ pressed }) => [styles.pay, pressed && styles.pressed]}
          >
            <CreditCard size={18} color={f.white} strokeWidth={2} />
            <Text style={styles.payText}>Внести предоплату 3 580 ₽</Text>
          </Pressable>
          <Pressable
            onPress={() => router.replace('/home')}
            style={({ pressed }) => [styles.home, pressed && styles.pressedBg]}
          >
            <Text style={styles.homeText}>На главную</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Step({
  state,
  label,
  num,
  muted,
}: {
  state: 'done' | 'now' | 'next';
  label: string;
  num?: string;
  muted?: boolean;
}) {
  return (
    <View style={styles.st}>
      <View
        style={[
          styles.b,
          state === 'done' && styles.bDone,
          state === 'now' && styles.bNow,
          state === 'next' && styles.bNext,
        ]}
      >
        {state === 'done' ? (
          <Check size={13} color={f.white} strokeWidth={2.5} />
        ) : (
          <Text style={[styles.bNum, state === 'now' && styles.bNumNow]}>{num}</Text>
        )}
      </View>
      <Text style={[styles.lb, muted && styles.lbMut]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },
  flex1: { flex: 1, minWidth: 0 },

  success: { paddingTop: 22, paddingHorizontal: 20, alignItems: 'center' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: f.greenSoft,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipText: { fontSize: 12.5, fontFamily: front.font.semibold, color: f.greenText },

  content: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 8 },

  clinic: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 14,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: f.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clinicName: { fontSize: 15, fontFamily: front.font.semibold, color: f.ink },
  clinicSub: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 3 },
  clinicSubText: { fontSize: 12, color: f.softText, fontFamily: front.font.regular },

  steps: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginHorizontal: 2 },
  st: { alignItems: 'center', width: 60 },
  b: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bDone: { backgroundColor: f.green },
  bNow: { backgroundColor: f.blueSoft, borderWidth: 2, borderColor: f.blue },
  bNext: { backgroundColor: f.ctrl },
  bNum: { fontSize: 12, fontFamily: front.font.semibold, color: f.tabIdle },
  bNumNow: { color: f.blue },
  lb: { fontSize: 10.5, fontFamily: front.font.medium, color: f.ink, marginTop: 5 },
  lbMut: { color: f.muted, fontFamily: front.font.regular },
  bar: { flex: 1, height: 2, marginBottom: 18, marginHorizontal: -6 },
  barOn: { backgroundColor: f.blue },
  barOff: { backgroundColor: f.track },

  receipt: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 20,
  },
  rows: { paddingHorizontal: 18 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: f.line },
  rowLabel: { fontSize: 13, color: f.softText, fontFamily: front.font.regular },
  rowVal: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.ink },
  rowValMut: { color: f.muted, fontFamily: front.font.medium },
  pre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 15,
    backgroundColor: f.greenSoft,
  },
  preT: { fontSize: 14, fontFamily: front.font.semibold, color: f.greenText },
  preA: { fontSize: 18, fontFamily: front.font.semibold, color: f.greenText },

  escrow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  escrowText: { fontSize: 11, color: f.noteText, lineHeight: 15, fontFamily: front.font.regular },
  demo: { textAlign: 'center', fontSize: 10.5, color: f.tabIdle, marginTop: 10, fontFamily: front.font.regular },

  foot: { padding: 20 },
  pay: {
    backgroundColor: f.blue,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.26,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  payText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },
  home: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  homeText: { fontSize: 14, fontFamily: front.font.medium, color: f.softText },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
