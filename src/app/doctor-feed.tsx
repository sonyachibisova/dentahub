import { Check, Clock, MapPin, Sparkles } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { DoctorTabBar } from '@/components/smiles/DoctorTabBar';
import { front } from '@/theme/front';

const f = front.color;

const FILTERS = ['Все', 'Рядом', 'Срочные', 'По профилю'];

type Sev = 'easy' | 'mid' | 'hard';
const SEV: Record<Sev, { label: string; bg: string; color: string }> = {
  easy: { label: 'лёгкая', bg: f.greenSoft, color: f.greenText },
  mid: { label: 'средняя', bg: f.amberSoft, color: f.amberText },
  hard: { label: 'высокая', bg: f.dangerSoft, color: f.dangerText },
};

const REQUESTS: {
  id: string;
  name: string;
  sev: Sev;
  desc: string;
  km: string;
  time: string;
  price: string;
  responses: string;
}[] = [
  {
    id: 'r1',
    name: 'Кариес + чистка',
    sev: 'mid',
    desc: 'Потемнение на жевательном зубе и налёт у дёсен. Хочет вылечить за один визит.',
    km: '2.4 км',
    time: '20 мин назад',
    price: '21 900 ₽',
    responses: '12 откликов',
  },
  {
    id: 'r2',
    name: 'Скол переднего зуба',
    sev: 'hard',
    desc: 'Откололся край верхнего резца, мешает и цепляется. Нужна реставрация.',
    km: '5.1 км',
    time: '1 ч назад',
    price: '12 400 ₽',
    responses: '4 отклика',
  },
  {
    id: 'r3',
    name: 'Профгигиена',
    sev: 'easy',
    desc: 'Плановая чистка и полировка, хочет записаться на выходных.',
    km: '1.2 км',
    time: '3 ч назад',
    price: '4 200 ₽',
    responses: '8 откликов',
  },
  {
    id: 'r4',
    name: 'Отбеливание',
    sev: 'easy',
    desc: 'Хочет осветлить эмаль перед свадьбой, спрашивает про безопасные методы.',
    km: '3.6 км',
    time: '4 ч назад',
    price: '9 800 ₽',
    responses: '6 откликов',
  },
];

/** Лента запросов врача — перенос макета «фронт/smiles-doctor-feed.html» 1-в-1. */
export default function DoctorFeedScreen() {
  const [filter, setFilter] = useState('Все');
  const [responded, setResponded] = useState<string[]>([]);

  return (
    <SafeAreaView style={styles.app} edges={['top', 'bottom']}>
      <View style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.header}>
          <Text style={styles.title}>Лента запросов</Text>
          <Text style={styles.sub}>Пациенты ищут врача в вашем регионе · 24 активных</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((c) => {
            const on = c === filter;
            return (
              <Pressable
                key={c}
                onPress={() => setFilter(c)}
                style={[styles.chip, on && styles.chipActive]}
              >
                <Text style={[styles.chipText, on && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {REQUESTS.map((r) => {
            const sev = SEV[r.sev];
            const done = responded.includes(r.id);
            return (
              <View key={r.id} style={styles.req}>
                <View style={styles.reqTop}>
                  <Text style={styles.reqNm}>{r.name}</Text>
                  <View style={[styles.badge, { backgroundColor: sev.bg }]}>
                    <Text style={[styles.badgeText, { color: sev.color }]}>{sev.label}</Text>
                  </View>
                </View>
                <Text style={styles.reqDesc}>{r.desc}</Text>
                <View style={styles.meta}>
                  <View style={styles.cell}>
                    <Sparkles size={13} color={f.blue} strokeWidth={2} />
                    <Text style={styles.cellText}>AI-оценка</Text>
                  </View>
                  <View style={styles.cell}>
                    <MapPin size={13} color={f.muted} strokeWidth={2} />
                    <Text style={styles.cellText}>{r.km}</Text>
                  </View>
                  <View style={styles.cell}>
                    <Clock size={13} color={f.muted} strokeWidth={2} />
                    <Text style={styles.cellText}>{r.time}</Text>
                  </View>
                </View>
                <View style={styles.foot}>
                  <Text style={styles.price}>
                    медиана <Text style={styles.priceBold}>{r.price}</Text> · {r.responses}
                  </Text>
                  {done ? (
                    <View style={[styles.resp, styles.respDone]}>
                      <Check size={14} color={f.greenText} strokeWidth={2.5} />
                      <Text style={styles.respDoneText}>Отклик отправлен</Text>
                    </View>
                  ) : (
                    <Pressable
                      onPress={() => setResponded((p) => [...p, r.id])}
                      style={({ pressed }) => [styles.resp, pressed && styles.pressed]}
                    >
                      <Text style={styles.respText}>Откликнуться</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>

        <DoctorTabBar active="feed" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  header: { paddingHorizontal: 22, paddingTop: 16, paddingBottom: 4 },
  title: { fontSize: 20, fontFamily: front.font.semibold, color: f.ink, letterSpacing: -0.2 },
  sub: { fontSize: 12, color: f.muted, marginTop: 3, fontFamily: front.font.regular },

  chips: { gap: 8, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 4 },
  chip: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    height: 34,
  },
  chipActive: { backgroundColor: f.ink, borderColor: f.ink },
  chipText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  chipTextActive: { color: f.white, fontFamily: front.font.medium },

  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 16 },

  req: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 15,
    marginBottom: 11,
  },
  reqTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reqNm: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.ink },
  badge: { borderRadius: 12, paddingHorizontal: 9, paddingVertical: 3 },
  badgeText: { fontSize: 10.5, fontFamily: front.font.medium },
  reqDesc: { fontSize: 12, color: f.softText, lineHeight: 18, marginTop: 7, fontFamily: front.font.regular },

  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 11 },
  cell: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cellText: { fontSize: 11.5, color: f.softText, fontFamily: front.font.regular },

  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: f.line,
  },
  price: { fontSize: 12, color: f.softText, fontFamily: front.font.regular, flex: 1 },
  priceBold: { color: f.ink, fontFamily: front.font.semibold },
  resp: {
    backgroundColor: f.blue,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  respText: { fontSize: 13, fontFamily: front.font.semibold, color: f.white },
  respDone: {
    backgroundColor: f.greenSoft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  respDoneText: { fontSize: 13, fontFamily: front.font.semibold, color: f.greenText },

  pressed: { opacity: 0.92, transform: [{ scale: 0.96 }] },
});
