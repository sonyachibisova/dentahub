import { useRouter } from 'expo-router';
import {
  ArrowUpRight,
  Calendar,
  Camera,
  House,
  Map as MapIcon,
  Sparkles,
  Star,
  Stethoscope,
  TriangleAlert,
  User,
  UserRound,
} from 'lucide-react-native';
import type { ComponentType } from 'react';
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

import { ProfileMenu } from '@/components/smiles/ProfileMenu';
import { front } from '@/theme/front';

const CHIPS = ['Все', 'Терапия', 'Хирургия', 'Гигиена'];

/**
 * Главная пациента — перенос макета «фронт/smiles-home.html» 1-в-1.
 * Приветствие, AI-герой, быстрые плитки, фильтры, карточка врача и нижний таббар.
 */
export default function HomeScreen() {
  const router = useRouter();
  const f = front.color;
  const [chip, setChip] = useState('Все');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <SafeAreaView style={styles.app} edges={['top', 'bottom']}>
      <View style={styles.appInner}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* header */}
          <View style={styles.header}>
            <View>
              <Image
                source={require('@/assets/images/smilee-logo.png')}
                style={styles.brandLogo}
                resizeMode="contain"
                accessibilityLabel="smilee"
              />
              <Text style={styles.hello}>Здравствуйте,{'\n'}Софья</Text>
            </View>
            <Pressable
              onPress={() => setMenuOpen((v) => !v)}
              style={[styles.avatar, menuOpen && styles.avatarActive]}
              accessibilityLabel="Профиль"
            >
              <Text style={styles.avatarText}>СЧ</Text>
            </Pressable>
          </View>

          <View style={styles.content}>
            {/* AI hero */}
            <View style={styles.hero}>
              <View style={styles.heroBlob} />
              <View style={styles.tag}>
                <Sparkles size={13} color={f.white} strokeWidth={2} />
                <Text style={styles.tagText}>AI-АНАЛИЗ</Text>
              </View>
              <Text style={styles.heroTitle}>
                Сфотографируйте зубы —{'\n'}получите план и цену
              </Text>
              <Pressable
                onPress={() => router.push('/analysis')}
                style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
              >
                <Camera size={16} color={f.blue} strokeWidth={2} />
                <Text style={styles.ctaText}>Начать анализ</Text>
              </Pressable>
            </View>

            {/* quick grid */}
            <View style={styles.grid2}>
              <Pressable
                onPress={() => router.push('/emergency')}
                style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
              >
                <View style={[styles.tileIc, { backgroundColor: f.redSoft }]}>
                  <TriangleAlert size={19} color={f.red} strokeWidth={2} />
                </View>
                <Text style={styles.tileTitle}>Острая боль</Text>
                <Text style={styles.tileSub}>приём сегодня →</Text>
              </Pressable>

              <Pressable
                onPress={() => router.push('/clinics')}
                style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
              >
                <View style={[styles.tileIc, { backgroundColor: f.blueSoft }]}>
                  <Stethoscope size={19} color={f.blue} strokeWidth={2} />
                </View>
                <Text style={styles.tileTitle}>Найти врача</Text>
                <Text style={styles.tileSub}>12 рядом →</Text>
              </Pressable>
            </View>

            {/* filter chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {CHIPS.map((c) => {
                const active = c === chip;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setChip(c)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {c}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* doctor card */}
            <Pressable
              onPress={() => router.push('/clinic')}
              style={({ pressed }) => [styles.doctor, pressed && styles.pressed]}
            >
              <View style={styles.doctorPh}>
                <UserRound size={22} color={f.softText} strokeWidth={2} />
              </View>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>Анна Верхова</Text>
                <Text style={styles.doctorSpec}>Терапевт-стоматолог</Text>
                <View style={styles.doctorMeta}>
                  <Star size={12} color={f.blue} strokeWidth={2} />
                  <Text style={styles.doctorMetaText}>
                    4.9 · 300 м · от 1 500 ₽
                  </Text>
                </View>
              </View>
              <View style={styles.doctorGo}>
                <ArrowUpRight size={18} color={f.white} strokeWidth={2} />
              </View>
            </Pressable>
          </View>
        </ScrollView>

        {/* tabbar */}
        <View style={styles.tabbar}>
          <TabIcon icon={House} active onPress={() => {}} label="Главная" />
          <TabIcon
            icon={Calendar}
            onPress={() => router.push('/schedule')}
            label="Записи"
          />
          <TabIcon
            icon={Camera}
            onPress={() => router.push('/analysis')}
            label="Анализ фото"
          />
          <TabIcon
            icon={MapIcon}
            onPress={() => router.push('/clinics')}
            label="Клиники"
          />
          <TabIcon
            icon={User}
            onPress={() => router.push('/profile')}
            label="Профиль"
          />
        </View>

        <ProfileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      </View>
    </SafeAreaView>
  );
}

function TabIcon({
  icon: Icon,
  active = false,
  onPress,
  label,
}: {
  icon: ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  active?: boolean;
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable onPress={onPress} style={styles.tabBtn} accessibilityLabel={label}>
      <Icon
        size={22}
        color={active ? front.color.ink : front.color.tabIdle}
        strokeWidth={2}
      />
    </Pressable>
  );
}

const f = front.color;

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
  brand: { fontSize: 12, color: f.muted, marginBottom: 4, fontFamily: front.font.regular },
  // фикс. размер и положение лого — как на стартовой /
  // marginTop 8 = (avatar 46 − logo 29) / 2, чтобы лого стояло на той же высоте,
  // что и на стартовой (там header выравнивает по центру относительно аватара)
  brandLogo: { width: 112, height: 29, marginTop: 8, marginBottom: 18 },
  hello: {
    fontSize: 24,
    fontFamily: front.font.semibold,
    color: f.ink,
    lineHeight: 28,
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
  avatarActive: {
    shadowColor: f.blue,
    shadowOpacity: 0.18,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    borderWidth: 4,
    borderColor: 'rgba(29,100,232,0.18)',
  },
  avatarText: { fontSize: 16, fontFamily: front.font.semibold, color: f.white },

  content: { paddingHorizontal: 18, paddingTop: 14 },

  hero: {
    backgroundColor: f.blue,
    borderRadius: front.radius.hero,
    padding: 20,
    overflow: 'hidden',
    shadowColor: f.blue,
    shadowOpacity: 0.22,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
  heroBlob: {
    position: 'absolute',
    right: -28,
    top: -28,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  tagText: {
    fontSize: 11,
    letterSpacing: 0.7,
    color: f.white,
    opacity: 0.85,
    fontFamily: front.font.medium,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: front.font.medium,
    color: f.white,
    marginTop: 9,
    lineHeight: 25,
  },
  cta: {
    marginTop: 16,
    alignSelf: 'flex-start',
    backgroundColor: f.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ctaText: { fontSize: 14, fontFamily: front.font.semibold, color: f.blue },

  grid2: { flexDirection: 'row', gap: 12, marginTop: 14 },
  tile: {
    flex: 1,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: front.radius.tile,
    padding: 16,
  },
  tileIc: {
    width: 40,
    height: 40,
    borderRadius: front.radius.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: {
    fontSize: 14,
    fontFamily: front.font.medium,
    color: f.ink,
    marginTop: 13,
  },
  tileSub: {
    fontSize: 11.5,
    color: f.muted,
    marginTop: 2,
    fontFamily: front.font.regular,
  },

  chips: { gap: 8, marginTop: 18, paddingRight: 4 },
  chip: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: front.radius.pill,
    paddingHorizontal: 17,
    paddingVertical: 8,
  },
  chipActive: { backgroundColor: f.ink, borderColor: f.ink },
  chipText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  chipTextActive: { color: f.white, fontFamily: front.font.medium },

  doctor: {
    marginTop: 14,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: front.radius.card,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  doctorPh: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorInfo: { flex: 1, minWidth: 0 },
  doctorName: { fontSize: 14.5, fontFamily: front.font.medium, color: f.ink },
  doctorSpec: {
    fontSize: 11.5,
    color: f.muted,
    marginTop: 1,
    fontFamily: front.font.regular,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 3,
  },
  doctorMetaText: { fontSize: 11.5, color: f.blue, fontFamily: front.font.regular },
  doctorGo: {
    width: 38,
    height: 38,
    borderRadius: front.radius.ctrl,
    backgroundColor: f.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: f.line,
    backgroundColor: f.card,
  },
  tabBtn: { padding: 4 },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
