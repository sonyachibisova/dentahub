import { useRouter } from 'expo-router';
import {
  BadgeCheck,
  BadgePercent,
  Calendar,
  ChevronLeft,
  ChevronRight,
  List,
  Map as MapIcon,
  ShieldCheck,
  Star,
} from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { ToothOutline } from '@/components/smiles/front-icons';
import { front } from '@/theme/front';

const f = front.color;

type Offer = {
  id: string;
  name: string;
  verified?: boolean;
  best?: boolean;
  price: string;
  rating: string;
  reviews: string;
  visits: string;
  warranty: string;
  material: string;
};

const OFFERS: Offer[] = [
  {
    id: 'vitastom',
    name: 'Клиника «Витастом»',
    best: true,
    price: '17 900 ₽',
    rating: '4.5',
    reviews: '64',
    visits: '1 визит · 5 дн.',
    warranty: 'Гарантия 12 мес.',
    material: 'Стандарт',
  },
  {
    id: 'sidorova',
    name: 'Доктор Сидорова А.В.',
    verified: true,
    price: '19 500 ₽',
    rating: '4.6',
    reviews: '96',
    visits: '2 визита · 9 дн.',
    warranty: 'Гарантия 12 мес.',
    material: 'Композит',
  },
  {
    id: 'zhemchug',
    name: 'Стоматология «Жемчуг»',
    verified: true,
    price: '21 900 ₽',
    rating: '4.7',
    reviews: '188',
    visits: '2 визита · 10 дн.',
    warranty: 'Гарантия 18 мес.',
    material: 'Пломба Filtek',
  },
  {
    id: 'dental-lux',
    name: 'Клиника «Дентал-Люкс»',
    price: '24 500 ₽',
    rating: '4.9',
    reviews: '320',
    visits: '1 визит · 6 дн.',
    warranty: 'Гарантия 24 мес.',
    material: 'Премиум',
  },
  {
    id: 'solomin',
    name: 'Доктор Соломин И.М.',
    verified: true,
    price: '22 300 ₽',
    rating: '4.8',
    reviews: '74',
    visits: '2 визита · 8 дн.',
    warranty: 'Гарантия 12 мес.',
    material: 'Композит',
  },
];

const PINS = [
  { color: f.green, price: '17 900 ₽', left: '30%', top: '32%' },
  { color: f.amber, price: '19 500 ₽', left: '66%', top: '26%' },
  { color: f.amber, price: '21 900 ₽', left: '44%', top: '58%' },
  { color: f.danger, price: '24 500 ₽', left: '78%', top: '52%' },
  { color: f.amber, price: '22 300 ₽', left: '22%', top: '70%' },
];

/** Подбор вариантов лечения — перенос макета «фронт/smiles-tender.html» 1-в-1. */
export default function TenderScreen() {
  const router = useRouter();
  const [view, setView] = useState<'list' | 'map'>('list');

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top']} style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.back, pressed && styles.pressedBg]}
            accessibilityLabel="Назад"
          >
            <ChevronLeft size={20} color={f.softText} strokeWidth={2} />
          </Pressable>
          <Text style={styles.title}>Подбираем варианты лечения</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.lead}>
            <View style={styles.live} />
            <Text style={styles.leadText}>
              Ваш обезличенный запрос отправлен врачам региона. Варианты приходят в
              реальном времени.
            </Text>
          </View>

          <View style={styles.stats}>
            <View style={[styles.stat, styles.statG]}>
              <Text style={[styles.statN, { color: f.greenText }]}>5</Text>
              <Text style={styles.statL}>вариантов</Text>
            </View>
            <View style={[styles.stat, styles.statB]}>
              <Text style={[styles.statN, { color: f.blue }]}>21 900 ₽</Text>
              <Text style={styles.statL}>медиана цены</Text>
            </View>
          </View>

          <View style={styles.seg}>
            <Pressable
              onPress={() => setView('list')}
              style={[styles.segBtn, view === 'list' && styles.segBtnOn]}
            >
              <List size={16} color={view === 'list' ? f.ink : f.softText} strokeWidth={2} />
              <Text style={[styles.segText, view === 'list' && styles.segTextOn]}>Список</Text>
            </Pressable>
            <Pressable
              onPress={() => setView('map')}
              style={[styles.segBtn, view === 'map' && styles.segBtnOn]}
            >
              <MapIcon size={16} color={view === 'map' ? f.ink : f.softText} strokeWidth={2} />
              <Text style={[styles.segText, view === 'map' && styles.segTextOn]}>Карта</Text>
            </Pressable>
          </View>

          {view === 'list' ? (
            <View style={styles.list}>
              {OFFERS.map((o) => (
                <View key={o.id} style={[styles.offer, o.best && styles.offerBest]}>
                  {o.best && (
                    <View style={styles.flag}>
                      <BadgePercent size={13} color={f.greenText} strokeWidth={2} />
                      <Text style={styles.flagText}>Выгодный вариант</Text>
                    </View>
                  )}
                  <Text style={[styles.price, o.best && styles.priceBest]}>{o.price}</Text>
                  <View style={styles.nameRow}>
                    <Text style={styles.offerName}>{o.name}</Text>
                    {o.verified && <BadgeCheck size={15} color={f.blue} strokeWidth={2} />}
                  </View>
                  <View style={styles.rate}>
                    <Star size={14} color={f.star} fill={f.star} strokeWidth={2} />
                    <Text style={styles.rateBold}>{o.rating}</Text>
                    <Text style={styles.rateText}>({o.reviews})</Text>
                  </View>
                  <View style={styles.tags}>
                    <Tag icon={<Calendar size={13} color={f.noteText} strokeWidth={2} />} label={o.visits} />
                    <Tag icon={<ShieldCheck size={13} color={f.noteText} strokeWidth={2} />} label={o.warranty} />
                    <Tag icon={<ToothOutline size={13} color={f.noteText} strokeWidth={2} />} label={o.material} />
                  </View>
                  <View style={styles.foot}>
                    <Pressable
                      onPress={() => router.push('/clinic')}
                      style={styles.plink}
                      hitSlop={6}
                    >
                      <Text style={styles.plinkText}>Профиль и отзывы</Text>
                      <ChevronRight size={15} color={f.blue} strokeWidth={2} />
                    </Pressable>
                    <Pressable
                      onPress={() => router.push('/booking')}
                      style={({ pressed }) => [styles.choose, pressed && styles.pressed]}
                    >
                      <Text style={styles.chooseText}>Выбрать</Text>
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View>
              <View style={styles.map}>
                {PINS.map((p) => (
                  <View
                    key={p.price}
                    style={[
                      styles.pin,
                      { backgroundColor: p.color, left: p.left as any, top: p.top as any },
                    ]}
                  >
                    <Text style={styles.pinText}>{p.price}</Text>
                  </View>
                ))}
                <View style={[styles.me, { left: '48%', top: '46%' }]} />
              </View>
              <View style={styles.legend}>
                <Legend color={f.green} label="выгодно" />
                <Legend color={f.amber} label="средняя" />
                <Legend color={f.danger} label="дороже" />
              </View>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function Tag({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <View style={styles.tag}>
      {icon}
      <Text style={styles.tagText}>{label}</Text>
    </View>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.ldot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  header: {
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, fontSize: 20, fontFamily: front.font.semibold, color: f.ink, letterSpacing: -0.2 },

  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 },

  lead: { flexDirection: 'row', alignItems: 'flex-start', gap: 7, marginBottom: 14 },
  live: { width: 8, height: 8, borderRadius: 4, backgroundColor: f.green, marginTop: 4 },
  leadText: { flex: 1, fontSize: 12.5, color: f.muted, lineHeight: 19, fontFamily: front.font.regular },

  stats: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  stat: { flex: 1, borderRadius: 18, paddingHorizontal: 16, paddingVertical: 15 },
  statG: { backgroundColor: f.greenSoft },
  statB: { backgroundColor: f.blueSoft },
  statN: { fontSize: 24, fontFamily: front.font.semibold, lineHeight: 26 },
  statL: { fontSize: 11.5, color: f.softText, marginTop: 6, fontFamily: front.font.regular },

  seg: { flexDirection: 'row', backgroundColor: f.seg, borderRadius: 14, padding: 4, marginBottom: 14 },
  segBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 11,
  },
  segBtnOn: {
    backgroundColor: f.white,
    shadowColor: f.ink,
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  segText: { fontSize: 13.5, fontFamily: front.font.medium, color: f.softText },
  segTextOn: { color: f.ink },

  list: { gap: 12 },
  offer: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 20,
    padding: 16,
  },
  offerBest: { borderWidth: 1.5, borderColor: f.green },
  flag: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: f.greenSoft,
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginBottom: 11,
  },
  flagText: { fontSize: 11, fontFamily: front.font.semibold, color: f.greenText },
  price: { position: 'absolute', right: 16, top: 16, fontSize: 17, fontFamily: front.font.semibold, color: f.ink },
  priceBest: { top: 44 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 96 },
  offerName: { fontSize: 16, fontFamily: front.font.semibold, color: f.ink },
  rate: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 5 },
  rateBold: { fontSize: 12.5, fontFamily: front.font.semibold, color: f.ink },
  rateText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 12 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: f.ctrl,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tagText: { fontSize: 11.5, color: f.softText, fontFamily: front.font.regular },
  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  plink: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  plinkText: { color: f.blue, fontSize: 13, fontFamily: front.font.semibold },
  choose: {
    backgroundColor: f.blue,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 11,
    shadowColor: f.blue,
    shadowOpacity: 0.24,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  chooseText: { fontSize: 14, fontFamily: front.font.semibold, color: f.white },

  map: {
    height: 300,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: f.mapBg,
  },
  pin: {
    position: 'absolute',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    transform: [{ translateX: -30 }, { translateY: -12 }],
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  pinText: { fontSize: 11, fontFamily: front.font.semibold, color: f.white },
  me: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: f.blue,
    borderWidth: 7,
    borderColor: 'rgba(29,100,232,0.2)',
  },
  legend: { flexDirection: 'row', gap: 16, marginTop: 10, marginHorizontal: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ldot: { width: 9, height: 9, borderRadius: 4.5 },
  legendText: { fontSize: 12, color: f.muted, fontFamily: front.font.regular },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
