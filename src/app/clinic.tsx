import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowUpRight,
  CalendarPlus,
  ChevronLeft,
  Heart,
  MapPin,
  Star,
  UserRound,
} from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DoctorTabBar } from '@/components/smiles/DoctorTabBar';
import { ToothOutline } from '@/components/smiles/front-icons';
import { front } from '@/theme/front';

const f = front.color;

const SERVICES = [
  { name: 'Консультация', price: '1 500 ₽' },
  { name: 'Профчистка Air Flow', price: '3 900 ₽' },
  { name: 'Лечение кариеса', price: 'от 4 200 ₽' },
  { name: 'Имплантация', price: 'от 35 000 ₽' },
];

const DOCTORS = [
  { name: 'Анна Верхова', spec: 'Терапевт-стоматолог', rate: '4.9 · от 1 500 ₽' },
  { name: 'Игорь Соломин', spec: 'Хирург-имплантолог', rate: '4.8 · от 2 000 ₽' },
];

const REVIEWS = [
  {
    initials: 'ИК',
    name: 'Ирина К.',
    date: '2 недели назад',
    text: 'Внимательный врач, подробно объяснили план лечения и цену заранее. Всё без боли.',
  },
  {
    initials: 'МД',
    name: 'Марат Д.',
    date: 'месяц назад',
    text: 'Быстро записали через приложение, чистка прошла отлично. Рекомендую клинику.',
  },
];

/** Профиль клиники — перенос макета «фронт/smiles-clinic.html» 1-в-1. */
export default function ClinicScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role?: string }>();
  const isDoctor = role === 'doctor';
  const [fav, setFav] = useState(false);

  return (
    <View style={styles.app}>
      <View style={styles.appInner}>
        <SafeAreaView edges={['top']} style={styles.heroSafe}>
          <View style={styles.hero}>
            <View style={styles.heroBlob} />
            <View style={styles.topbar}>
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [styles.icobtn, pressed && styles.pressed]}
                accessibilityLabel="Назад"
              >
                <ChevronLeft size={20} color={f.white} strokeWidth={2} />
              </Pressable>
              <Pressable
                onPress={() => setFav((v) => !v)}
                style={({ pressed }) => [
                  styles.icobtn,
                  fav && styles.icobtnFavOn,
                  pressed && styles.pressed,
                ]}
                accessibilityLabel="В избранное"
              >
                <Heart
                  size={19}
                  color={fav ? f.danger : f.white}
                  fill={fav ? f.danger : 'transparent'}
                  strokeWidth={2}
                />
              </Pressable>
            </View>

            <View style={styles.idrow}>
              <View style={styles.logo}>
                <ToothOutline size={30} color={f.blue} strokeWidth={2} />
              </View>
              <View style={styles.flex1}>
                <Text style={styles.name}>Дентал-Люкс</Text>
                <View style={styles.addr}>
                  <MapPin size={14} color={f.white} strokeWidth={2} />
                  <Text style={styles.addrText}>ул. Баумана, 12 · Вахитовский</Text>
                </View>
              </View>
            </View>

            <View style={styles.pills}>
              <View style={styles.pill}>
                <Star size={14} color={f.heroRound} fill={f.heroRound} strokeWidth={2} />
                <Text style={styles.pillText}>4.9</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>320 отзывов</Text>
              </View>
              <View style={styles.pill}>
                <View style={styles.freeDot} />
                <Text style={styles.pillText}>свободно</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Услуги */}
          <Section title="Услуги и цены" />
          <View style={styles.svc}>
            {SERVICES.map((s, i) => (
              <View
                key={s.name}
                style={[styles.svcRow, i === SERVICES.length - 1 && styles.svcRowLast]}
              >
                <Text style={styles.svcName}>{s.name}</Text>
                <Text style={styles.svcPrice}>{s.price}</Text>
              </View>
            ))}
          </View>

          {/* Врачи */}
          <Section title="Врачи" action="Все 8 →" />
          {DOCTORS.map((d) => (
            <Pressable
              key={d.name}
              style={styles.doc}
            >
              <View style={styles.ava}>
                <UserRound size={22} color={f.softText} strokeWidth={2} />
              </View>
              <View style={styles.flex1}>
                <Text style={styles.docName}>{d.name}</Text>
                <Text style={styles.docSpec}>{d.spec}</Text>
                <View style={styles.docRate}>
                  <Star size={13} color={f.star} fill={f.star} strokeWidth={2} />
                  <Text style={styles.docRateText}>{d.rate}</Text>
                </View>
              </View>
              <View style={styles.docGo}>
                <ArrowUpRight size={17} color={f.softText} strokeWidth={2} />
              </View>
            </Pressable>
          ))}

          {/* Примеры работ */}
          <View style={styles.secGap}>
            <Section title="Примеры работ" action="Все →" />
            <View style={styles.works}>
              <View style={styles.ba}>
                <View style={styles.baTag}>
                  <Text style={styles.baTagText}>До</Text>
                </View>
              </View>
              <View style={[styles.ba, styles.baAfter]}>
                <View style={styles.baTag}>
                  <Text style={styles.baTagText}>После</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Отзывы */}
          <View style={styles.secGap}>
            <Section title="Отзывы · 320" action="Все →" />
            {REVIEWS.map((r) => (
              <View key={r.initials} style={styles.review}>
                <View style={styles.reviewTop}>
                  <View style={styles.reviewAv}>
                    <Text style={styles.reviewAvText}>{r.initials}</Text>
                  </View>
                  <View style={styles.flex1}>
                    <Text style={styles.reviewName}>{r.name}</Text>
                    <Text style={styles.reviewDate}>{r.date}</Text>
                  </View>
                  <View style={styles.stars}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={13} color={f.star} fill={f.star} strokeWidth={2} />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewText}>{r.text}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.book}>
          <Pressable
            onPress={() => router.push('/booking')}
            style={({ pressed }) => [styles.bookBtn, pressed && styles.pressed]}
          >
            <CalendarPlus size={18} color={f.white} strokeWidth={2} />
            <Text style={styles.bookText}>Записаться · от 1 500 ₽</Text>
          </Pressable>
        </View>

        <SafeAreaView edges={['bottom']} style={styles.bottomSafe}>
          {isDoctor && <DoctorTabBar active="profile" />}
        </SafeAreaView>
      </View>
    </View>
  );
}

function Section({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.secH}>
      <Text style={styles.secT}>{title}</Text>
      {action ? <Text style={styles.secAll}>{action}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },
  flex1: { flex: 1, minWidth: 0 },

  heroSafe: { backgroundColor: f.blue },
  hero: {
    backgroundColor: f.blue,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 22,
    overflow: 'hidden',
  },
  heroBlob: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  icobtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icobtnFavOn: { backgroundColor: f.white },
  idrow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: f.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  name: { fontSize: 21, fontFamily: front.font.semibold, color: f.white, letterSpacing: -0.2 },
  addr: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  addrText: { fontSize: 12.5, color: f.white, opacity: 0.9, fontFamily: front.font.regular },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  pillText: { fontSize: 12, color: f.white, fontFamily: front.font.regular },
  freeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#7ef0b0' },

  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 20 },
  secGap: { marginTop: 22 },
  secH: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  secT: { fontSize: 16, fontFamily: front.font.semibold, color: f.ink },
  secAll: { fontSize: 12.5, color: f.blue, fontFamily: front.font.medium },

  svc: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 18,
    paddingHorizontal: 16,
  },
  svcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: f.line,
  },
  svcRowLast: { borderBottomWidth: 0 },
  svcName: { fontSize: 14, color: f.ink, fontFamily: front.font.regular },
  svcPrice: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },

  doc: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 18,
    padding: 13,
    marginBottom: 10,
  },
  ava: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docName: { fontSize: 14.5, fontFamily: front.font.medium, color: f.ink },
  docSpec: { fontSize: 11.5, color: f.muted, marginTop: 1, fontFamily: front.font.regular },
  docRate: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  docRateText: { fontSize: 11.5, color: f.softText, fontFamily: front.font.regular },
  docGo: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },

  works: { flexDirection: 'row', gap: 11 },
  ba: {
    flex: 1,
    borderRadius: 16,
    height: 130,
    backgroundColor: '#d7e0ee',
    overflow: 'hidden',
  },
  baAfter: { backgroundColor: '#e8ddcf' },
  baTag: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  baTagText: { fontSize: 11, color: f.softText, fontFamily: front.font.medium },

  review: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 18,
    padding: 15,
    marginBottom: 10,
  },
  reviewTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  reviewAv: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvText: { fontSize: 13, fontFamily: front.font.semibold, color: f.softText },
  reviewName: { fontSize: 13.5, fontFamily: front.font.medium, color: f.ink },
  reviewDate: { fontSize: 11, color: f.muted, marginTop: 1, fontFamily: front.font.regular },
  stars: { flexDirection: 'row', gap: 1 },
  reviewText: {
    fontSize: 12.5,
    color: f.softText,
    lineHeight: 19,
    marginTop: 9,
    fontFamily: front.font.regular,
  },

  book: {
    backgroundColor: f.card,
    borderTopWidth: 1,
    borderTopColor: f.line,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
  },
  bottomSafe: { backgroundColor: f.card },
  bookBtn: {
    backgroundColor: f.blue,
    borderRadius: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.28,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  bookText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
