import { useRouter } from 'expo-router';
import {
  Calendar,
  ChevronRight,
  Clock,
  LifeBuoy,
  Settings,
  SquarePen,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DoctorTabBar } from '@/components/smiles/DoctorTabBar';
import { ProfileMenu, type MenuEntry } from '@/components/smiles/ProfileMenu';
import { front } from '@/theme/front';

const f = front.color;

const DAYS = [
  { wd: 'Вт', d: 8, dot: true, on: true },
  { wd: 'Ср', d: 9, dot: true },
  { wd: 'Чт', d: 10, dot: false },
  { wd: 'Пт', d: 11, dot: true },
  { wd: 'Сб', d: 12, dot: false },
];

type Sev = 'easy' | 'mid' | 'hard';
const SEV: Record<Sev, { label: string; bg: string; color: string }> = {
  easy: { label: 'лёгкая', bg: f.greenSoft, color: f.greenText },
  mid: { label: 'средняя', bg: f.amberSoft, color: f.amberText },
  hard: { label: 'высокая', bg: f.dangerSoft, color: f.dangerText },
};

const REQUESTS: { name: string; sev: Sev; desc: string; meta: string }[] = [
  {
    name: 'Пациент №1842',
    sev: 'mid',
    desc: 'Возможный кариес на жевательном зубе, беспокоит от холодного.',
    meta: '2 ч назад · хочет записаться завтра',
  },
  {
    name: 'Пациент №1903',
    sev: 'easy',
    desc: 'Профгигиена: налёт и камень у линии дёсен.',
    meta: '5 ч назад · на этой неделе',
  },
  {
    name: 'Пациент №1876',
    sev: 'hard',
    desc: 'Удаление зуба мудрости, острая боль.',
    meta: 'вчера · как можно скорее',
  },
];

const DOCTOR_MENU: MenuEntry[] = [
  { icon: <SquarePen size={18} color={f.softText} strokeWidth={2} />, label: 'Редактировать профиль', path: '/profile-edit' },
  { icon: <Calendar size={18} color={f.softText} strokeWidth={2} />, label: 'Мой календарь', path: '/schedule?role=doctor' },
  { icon: <Settings size={18} color={f.softText} strokeWidth={2} />, label: 'Настройки', path: '/settings' },
  { icon: <LifeBuoy size={18} color={f.softText} strokeWidth={2} />, label: 'Помощь и поддержка' },
];

/** Личный кабинет врача — перенос макета «фронт/smiles-doctor-home.html» 1-в-1. */
export default function DoctorHomeScreen() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(0);

  return (
    <SafeAreaView style={styles.app} edges={['top', 'bottom']}>
      <View style={styles.appInner}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* header */}
          <View style={styles.header}>
            <View>
              <View style={styles.brandRow}>
                <Image
                  source={require('@/assets/images/smilee-logo.png')}
                  style={styles.brandLogo}
                  resizeMode="contain"
                  accessibilityLabel="smilee"
                />
                <Text style={styles.brand}> · врач</Text>
              </View>
              <Text style={styles.hello}>Здравствуйте,{'\n'}Анна</Text>
            </View>
            <Pressable
              onPress={() => setMenuOpen((v) => !v)}
              style={[styles.avatar, menuOpen && styles.avatarActive]}
              accessibilityLabel="Профиль"
            >
              <Text style={styles.avatarText}>АВ</Text>
            </Pressable>
          </View>

          <View style={styles.content}>
            {/* today */}
            <View style={styles.today}>
              <View style={styles.th}>
                <Text style={styles.thT}>Сегодня · 4 приёма</Text>
                <Pressable onPress={() => router.push('/schedule?role=doctor')} style={styles.lnk} hitSlop={6}>
                  <Text style={styles.lnkText}>Календарь</Text>
                  <ChevronRight size={14} color={f.blue} strokeWidth={2} />
                </Pressable>
              </View>
              <View style={styles.strip}>
                {DAYS.map((d, i) => {
                  const on = i === activeDay;
                  return (
                    <Pressable
                      key={d.d}
                      onPress={() => setActiveDay(i)}
                      style={[styles.stripD, on && styles.stripDOn]}
                    >
                      <Text style={[styles.stripWd, on && styles.stripOnText]}>{d.wd}</Text>
                      <Text style={[styles.stripNum, on && styles.stripOnText]}>{d.d}</Text>
                      <View style={[styles.pipe, on && styles.pipeOn, !d.dot && styles.pipeHidden]} />
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.next}>
                <Clock size={15} color={f.blue} strokeWidth={2} />
                <Text style={styles.nextText}>
                  Ближайший — <Text style={styles.nextBold}>14:30</Text>, Лечение кариеса
                </Text>
              </View>
            </View>

            {/* requests */}
            <View style={styles.secH}>
              <Text style={styles.secT}>Заявки вам</Text>
              <View style={styles.cnt}>
                <Text style={styles.cntText}>3 новые</Text>
              </View>
            </View>

            {REQUESTS.map((r) => {
              const sev = SEV[r.sev];
              return (
                <Pressable key={r.name} style={styles.req}>
                  <View style={styles.reqInfo}>
                    <View style={styles.reqTop}>
                      <Text style={styles.reqNm}>{r.name}</Text>
                      <View style={[styles.badge, { backgroundColor: sev.bg }]}>
                        <Text style={[styles.badgeText, { color: sev.color }]}>{sev.label}</Text>
                      </View>
                    </View>
                    <Text style={styles.reqDesc}>{r.desc}</Text>
                    <Text style={styles.reqMeta}>{r.meta}</Text>
                  </View>
                  <View style={styles.reqGo}>
                    <ChevronRight size={17} color={f.softText} strokeWidth={2} />
                  </View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <DoctorTabBar active="home" />

        <ProfileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          initials="АВ"
          name="Анна Верхова"
          subtitle="Терапевт-стоматолог"
          role="Врач"
          items={DOCTOR_MENU}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },
  scroll: { flexGrow: 1 },

  header: {
    paddingHorizontal: 22,
    // фикс. верхнее положение лого — одинаково на всех страницах
    paddingTop: 18,
    paddingBottom: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // лого/текст выравниваются по верху слева, аватар — справа
    alignItems: 'flex-start',
  },
  brand: { fontSize: 11, color: f.muted, fontFamily: front.font.regular },
  // marginTop 8 = (avatar 46 − logo 29) / 2 — та же высота лого, что и на стартовой;
  // marginBottom 18 — фикс. минимальный отступ до надписи под лого
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  // фикс. размер лого — как на стартовой /
  brandLogo: { width: 112, height: 29 },
  hello: {
    fontSize: 23,
    fontFamily: front.font.semibold,
    color: f.ink,
    lineHeight: 27,
    letterSpacing: -0.2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: f.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarActive: { borderWidth: 4, borderColor: 'rgba(29,100,232,0.18)' },
  avatarText: { fontSize: 16, fontFamily: front.font.semibold, color: f.white },

  content: { paddingHorizontal: 18, paddingTop: 14 },

  today: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 20,
    padding: 15,
  },
  th: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  thT: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  lnk: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  lnkText: { fontSize: 12.5, color: f.blue, fontFamily: front.font.medium },

  strip: { flexDirection: 'row', gap: 6 },
  stripD: {
    flex: 1,
    borderRadius: 13,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
  },
  stripDOn: { backgroundColor: f.blue, borderColor: f.blue },
  stripWd: { fontSize: 10, color: f.muted, fontFamily: front.font.regular },
  stripNum: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  stripOnText: { color: f.white },
  pipe: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: f.blue, marginTop: 4 },
  pipeOn: { backgroundColor: f.white },
  pipeHidden: { opacity: 0 },

  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: f.line,
  },
  nextText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  nextBold: { color: f.ink, fontFamily: front.font.semibold },

  secH: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
  },
  secT: { fontSize: 16, fontFamily: front.font.semibold, color: f.ink },
  cnt: { backgroundColor: f.danger, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 2 },
  cntText: { fontSize: 11, fontFamily: front.font.semibold, color: f.white },

  req: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 15,
    marginBottom: 11,
    flexDirection: 'row',
    gap: 13,
    alignItems: 'center',
  },
  reqInfo: { flex: 1, minWidth: 0 },
  reqTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reqNm: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  badge: { borderRadius: 11, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontSize: 10, fontFamily: front.font.medium },
  reqDesc: { fontSize: 12.5, color: f.softText, marginTop: 6, lineHeight: 18, fontFamily: front.font.regular },
  reqMeta: { fontSize: 11, color: f.muted, marginTop: 7, fontFamily: front.font.regular },
  reqGo: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
