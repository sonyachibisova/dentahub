import { useRouter } from 'expo-router';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  FileText,
  Globe,
  LogOut,
  Mail,
  MapPin,
  Moon,
  ShieldCheck,
} from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { front } from '@/theme/front';

const f = front.color;

type IconType = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

/** Настройки — перенос макета «фронт/smiles-settings.html» 1-в-1. */
export default function SettingsScreen() {
  const router = useRouter();
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  const [geo, setGeo] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.back, pressed && styles.pressedBg]}
            accessibilityLabel="Назад"
          >
            <ChevronLeft size={20} color={f.softText} strokeWidth={2} />
          </Pressable>
          <Text style={styles.title}>Настройки</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.grp}>Уведомления</Text>
          <View style={styles.card}>
            <ToggleRow icon={Bell} label="Push-уведомления" value={push} onToggle={() => setPush((v) => !v)} />
            <ToggleRow icon={Mail} label="Email-рассылка" value={email} onToggle={() => setEmail((v) => !v)} />
            <ToggleRow icon={MapPin} label="Геолокация" value={geo} onToggle={() => setGeo((v) => !v)} last />
          </View>

          <Text style={[styles.grp, styles.grpMt]}>Приложение</Text>
          <View style={styles.card}>
            <ToggleRow icon={Moon} label="Тёмная тема" value={dark} onToggle={() => setDark((v) => !v)} />
            <LinkRow icon={Globe} label="Язык" val="Русский" last />
          </View>

          <Text style={[styles.grp, styles.grpMt]}>Безопасность</Text>
          <View style={styles.card}>
            <LinkRow icon={ShieldCheck} label="Код-пароль" val="Выкл." last />
          </View>

          <Text style={[styles.grp, styles.grpMt]}>О приложении</Text>
          <View style={styles.card}>
            <LinkRow icon={FileText} label="Политика конфиденциальности" />
            <LinkRow icon={FileText} label="Условия использования" last />
          </View>

          <Pressable
            onPress={() => router.replace('/')}
            style={({ pressed }) => [styles.logout, pressed && styles.pressedBg]}
          >
            <LogOut size={17} color={f.danger} strokeWidth={2} />
            <Text style={styles.logoutText}>Выйти из аккаунта</Text>
          </Pressable>
          <Text style={styles.ver}>SMILES · версия 1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function ToggleRow({
  icon: Icon,
  label,
  value,
  onToggle,
  last,
}: {
  icon: IconType;
  label: string;
  value: boolean;
  onToggle: () => void;
  last?: boolean;
}) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <Icon size={18} color={f.softText} strokeWidth={2} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Pressable onPress={onToggle} style={[styles.tg, value && styles.tgOn]} accessibilityLabel="Переключить">
        <View style={[styles.knob, value && styles.knobOn]} />
      </Pressable>
    </View>
  );
}

function LinkRow({
  icon: Icon,
  label,
  val,
  last,
}: {
  icon: IconType;
  label: string;
  val?: string;
  last?: boolean;
}) {
  return (
    <Pressable style={[styles.row, !last && styles.rowBorder]}>
      <Icon size={18} color={f.softText} strokeWidth={2} />
      <Text style={styles.rowLabel}>{label}</Text>
      {val ? <Text style={styles.rowVal}>{val}</Text> : null}
      <ChevronRight size={15} color={f.tabIdle} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  header: {
    paddingHorizontal: 22,
    paddingTop: 4,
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
  title: { fontSize: 20, fontFamily: front.font.semibold, color: f.ink, letterSpacing: -0.2 },

  content: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 24 },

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
  card: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: f.line },
  rowLabel: { flex: 1, fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  rowVal: { fontSize: 12.5, color: f.muted, fontFamily: front.font.regular },

  tg: {
    width: 40,
    height: 23,
    borderRadius: 12,
    backgroundColor: f.track,
    justifyContent: 'center',
  },
  tgOn: { backgroundColor: f.blue },
  knob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: f.white,
    marginLeft: 2.5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  knobOn: { marginLeft: 19.5 },

  logout: {
    marginTop: 18,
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
  ver: { textAlign: 'center', fontSize: 11, color: f.placeholder, marginTop: 16, fontFamily: front.font.regular },

  pressedBg: { opacity: 0.7 },
});
