import { useRouter } from 'expo-router';
import {
  Calendar,
  ChevronRight,
  Clock,
  Heart,
  History,
  LifeBuoy,
  LogOut,
  Settings,
  Sparkles,
  SquarePen,
} from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PatientTabBar } from '@/components/smiles/PatientTabBar';
import { front } from '@/theme/front';

const f = front.color;

type IconType = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
type Item = { icon: IconType; label: string; path?: string; badge?: string };

const ACTIVITY: Item[] = [
  { icon: Calendar, label: 'Мои записи', path: '/schedule', badge: '2' },
  { icon: Sparkles, label: 'Мои AI-оценки', path: '/analysis/result' },
  { icon: Heart, label: 'Избранные клиники', path: '/clinics' },
  { icon: History, label: 'История лечения' },
];

const ACCOUNT: Item[] = [
  { icon: Settings, label: 'Настройки', path: '/settings' },
  { icon: LifeBuoy, label: 'Помощь и поддержка' },
];

/** Профиль пациента — перенос макета «фронт/smiles-profile.html» 1-в-1. */
export default function ProfileScreen() {
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);

  function go(path?: string) {
    if (path) router.push(path as never);
  }

  return (
    <View style={styles.app}>
      <View style={styles.appInner}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* hero */}
          <SafeAreaView edges={['top']} style={styles.heroSafe}>
            <View style={styles.hero}>
              <View style={styles.heroBlob} />
              <View style={styles.heroRow}>
                <View style={styles.ava}>
                  <Text style={styles.avaText}>СЧ</Text>
                </View>
                <View style={styles.who}>
                  <Text style={styles.nm}>Софья Чибисова</Text>
                  <Text style={styles.ph}>+7 900 123-45-67</Text>
                </View>
                <Pressable
                  onPress={() => router.push('/profile-edit')}
                  style={({ pressed }) => [styles.edit, pressed && styles.pressed]}
                  accessibilityLabel="Редактировать"
                >
                  <SquarePen size={17} color={f.white} strokeWidth={2} />
                </Pressable>
              </View>
            </View>
          </SafeAreaView>

          {/* next appointment */}
          <View style={styles.nextwrap}>
            <Pressable
              onPress={() => router.push('/schedule')}
              style={({ pressed }) => [styles.next, pressed && styles.pressed]}
            >
              <View style={styles.nextIc}>
                <Clock size={20} color={f.blue} strokeWidth={2} />
              </View>
              <View style={styles.flex1}>
                <Text style={styles.nextLbl}>Ближайшая запись</Text>
                <Text style={styles.nextVal}>Завтра, 14:30 · Дентал-Люкс</Text>
              </View>
              <ChevronRight size={16} color={f.tabIdle} strokeWidth={2} />
            </Pressable>
          </View>

          <View style={styles.content}>
            <Text style={styles.grp}>Активность</Text>
            <View style={styles.list}>
              {ACTIVITY.map((it, i) => (
                <Row key={it.label} item={it} last={i === ACTIVITY.length - 1} onPress={() => go(it.path)} />
              ))}
            </View>

            <Text style={[styles.grp, styles.grpMt]}>Аккаунт</Text>
            <View style={styles.list}>
              {ACCOUNT.map((it, i) => (
                <Row key={it.label} item={it} last={i === ACCOUNT.length - 1} onPress={() => go(it.path)} />
              ))}
            </View>

            <Pressable
              onPress={() => setConfirm(true)}
              style={({ pressed }) => [styles.logout, pressed && styles.pressedBg]}
            >
              <LogOut size={17} color={f.danger} strokeWidth={2} />
              <Text style={styles.logoutText}>Выйти из аккаунта</Text>
            </Pressable>
          </View>
        </ScrollView>

        <SafeAreaView edges={['bottom']} style={styles.tabSafe}>
          <PatientTabBar active="profile" />
        </SafeAreaView>

        {confirm && (
          <View style={styles.modal}>
            <View style={styles.box}>
              <View style={styles.mic}>
                <LogOut size={26} color={f.danger} strokeWidth={2} />
              </View>
              <Text style={styles.boxTitle}>Выйти из аккаунта?</Text>
              <Text style={styles.boxText}>
                Вы сможете войти снова в любой момент. Данные профиля сохранятся.
              </Text>
              <Pressable
                onPress={() => {
                  setConfirm(false);
                  router.replace('/');
                }}
                style={({ pressed }) => [styles.out, pressed && styles.pressed]}
              >
                <Text style={styles.outText}>Выйти</Text>
              </Pressable>
              <Pressable
                onPress={() => setConfirm(false)}
                style={({ pressed }) => [styles.cancel, pressed && styles.pressedBg]}
              >
                <Text style={styles.cancelText}>Отмена</Text>
              </Pressable>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

function Row({ item, last, onPress }: { item: Item; last: boolean; onPress: () => void }) {
  const Icon = item.icon;
  return (
    <Pressable onPress={onPress} style={[styles.item, !last && styles.itemBorder]}>
      <Icon size={18} color={f.softText} strokeWidth={2} />
      <Text style={styles.itemLabel}>{item.label}</Text>
      {item.badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.badge}</Text>
        </View>
      ) : (
        <ChevronRight size={15} color={f.tabIdle} strokeWidth={2} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },
  scroll: { flexGrow: 1 },
  flex1: { flex: 1, minWidth: 0 },
  tabSafe: { backgroundColor: f.card },

  heroSafe: { backgroundColor: f.blue },
  hero: {
    backgroundColor: f.blue,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 46,
    overflow: 'hidden',
  },
  heroBlob: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  ava: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: f.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avaText: { fontSize: 22, fontFamily: front.font.semibold, color: f.blue },
  who: { flex: 1, minWidth: 0 },
  nm: { fontSize: 18, fontFamily: front.font.semibold, color: f.white },
  ph: { fontSize: 12.5, color: f.white, opacity: 0.9, marginTop: 2, fontFamily: front.font.regular },
  edit: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nextwrap: { paddingHorizontal: 18, marginTop: -30 },
  next: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 14,
    shadowColor: f.ink,
    shadowOpacity: 0.06,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  nextIc: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: f.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextLbl: { fontSize: 11, color: f.muted, fontFamily: front.font.regular },
  nextVal: { fontSize: 13.5, fontFamily: front.font.semibold, color: f.ink, marginTop: 2 },

  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 20 },
  grp: {
    fontSize: 11,
    color: f.muted,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginHorizontal: 2,
    marginBottom: 8,
    fontFamily: front.font.regular,
  },
  grpMt: { marginTop: 18 },
  list: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  item: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13 },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: f.line },
  itemLabel: { flex: 1, fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  badge: { backgroundColor: f.blue, borderRadius: 9, paddingHorizontal: 7, paddingVertical: 1 },
  badgeText: { fontSize: 10, fontFamily: front.font.semibold, color: f.white },

  logout: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutText: { fontSize: 14, color: f.danger, fontFamily: front.font.medium },

  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(17,24,39,0.4)',
    zIndex: 30,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
  },
  box: {
    backgroundColor: f.white,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: f.ink,
    shadowOpacity: 0.25,
    shadowRadius: 46,
    shadowOffset: { width: 0, height: 20 },
    elevation: 16,
  },
  mic: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: f.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxTitle: { fontSize: 18, fontFamily: front.font.semibold, color: f.ink, marginTop: 16 },
  boxText: {
    fontSize: 12.5,
    color: f.muted,
    lineHeight: 19,
    marginTop: 7,
    textAlign: 'center',
    fontFamily: front.font.regular,
  },
  out: {
    width: '100%',
    backgroundColor: f.danger,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  outText: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.white },
  cancel: {
    width: '100%',
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: { fontSize: 14, fontFamily: front.font.medium, color: f.softText },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
