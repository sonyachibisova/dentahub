import { useRouter } from 'expo-router';
import {
  ChevronLeft,
  Circle,
  Clock,
  Droplet,
  Ellipsis,
  Frown,
  Search,
  Zap,
} from 'lucide-react-native';
import type { ComponentType } from 'react';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ToothOutline } from '@/components/smiles/front-icons';
import { front } from '@/theme/front';

/**
 * Острая боль — перенос макета «фронт/smiles-emergency.html» 1-в-1.
 * Синий hero, сетка симптомов, описание, кнопка «Найти врача сейчас».
 */
type Symptom = {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
};

const SYMPTOMS: Symptom[] = [
  { id: 'pain', label: 'Сильная острая боль', icon: Zap },
  { id: 'flux', label: 'Флюс / отёк', icon: Frown },
  { id: 'trauma', label: 'Травма зуба', icon: ToothOutline },
  { id: 'filling', label: 'Выпала пломба / коронка', icon: Circle },
  { id: 'bleed', label: 'Кровотечение', icon: Droplet },
  { id: 'other', label: 'Другое', icon: Ellipsis },
];

export default function EmergencyScreen() {
  const router = useRouter();
  const f = front.color;
  const [active, setActive] = useState('pain');
  const [note, setNote] = useState('');

  return (
    <View style={styles.app}>
      <View style={styles.appInner}>
        {/* blue hero */}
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
            </View>
            <Text style={styles.heroName}>Острая боль</Text>
            <Text style={styles.heroSub}>
              Быстро подберём врача, который примет вас сегодня
            </Text>
            <View style={styles.urg}>
              <Clock size={14} color={f.white} strokeWidth={2} />
              <Text style={styles.urgText}>Приоритетная обработка</Text>
            </View>
          </View>
        </SafeAreaView>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.qh}>Что случилось?</Text>
          <View style={styles.grid}>
            {SYMPTOMS.map((s) => {
              const on = s.id === active;
              const Icon = s.icon;
              return (
                <Pressable
                  key={s.id}
                  onPress={() => setActive(s.id)}
                  style={[styles.tile, on && styles.tileOn]}
                >
                  <View style={[styles.tileIc, on && styles.tileIcOn]}>
                    <Icon
                      size={22}
                      color={on ? f.blue : f.softText}
                      strokeWidth={2}
                    />
                  </View>
                  <Text style={styles.tileText}>{s.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.qh, styles.qhGap]}>
            Коротко опишите <Text style={styles.qhSpan}>(необязательно)</Text>
          </Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Например: резкая боль справа снизу, отдаёт в ухо…"
            placeholderTextColor={f.muted}
            multiline
            style={styles.ta}
          />
        </ScrollView>

        {/* sticky footer */}
        <SafeAreaView edges={['bottom']} style={styles.book}>
          <Pressable
            onPress={() => router.push('/emergency-doctors')}
            style={({ pressed }) => [styles.bookBtn, pressed && styles.pressed]}
          >
            <Search size={18} color={f.white} strokeWidth={2} />
            <Text style={styles.bookText}>Найти врача сейчас</Text>
          </Pressable>
        </SafeAreaView>
      </View>
    </View>
  );
}

const f = front.color;

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  heroSafe: { backgroundColor: f.blue },
  hero: {
    backgroundColor: f.blue,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 22,
    overflow: 'hidden',
    shadowColor: f.blue,
    shadowOpacity: 0.22,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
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
  topbar: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  icobtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroName: {
    fontSize: 21,
    fontFamily: front.font.semibold,
    color: f.white,
    letterSpacing: -0.2,
  },
  heroSub: {
    fontSize: 12.5,
    color: f.white,
    opacity: 0.92,
    marginTop: 5,
    maxWidth: 280,
    fontFamily: front.font.regular,
  },
  urg: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
    marginTop: 14,
  },
  urgText: { fontSize: 12, color: f.white, fontFamily: front.font.regular },

  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 20 },
  qh: {
    fontSize: 16,
    fontFamily: front.font.semibold,
    color: f.ink,
    marginHorizontal: 2,
    marginBottom: 13,
  },
  qhGap: { marginTop: 22 },
  qhSpan: { color: f.muted, fontSize: 12.5, fontFamily: front.font.regular },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
  tile: {
    width: '48%',
    flexGrow: 1,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 15,
  },
  tileOn: { borderColor: f.blue, backgroundColor: '#f4f8fe' },
  tileIc: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  tileIcOn: { backgroundColor: f.blueSoft },
  tileText: {
    fontSize: 13.5,
    fontFamily: front.font.medium,
    color: f.ink,
    lineHeight: 18,
  },

  ta: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.field,
    borderRadius: 14,
    padding: 14,
    fontSize: 13.5,
    color: f.ink,
    minHeight: 88,
    textAlignVertical: 'top',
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
