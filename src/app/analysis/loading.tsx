import { useRouter } from 'expo-router';
import { Check, Sparkles } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { front } from '@/theme/front';

const f = front.color;

const STEPS = [
  { at: 15, label: 'Проверка качества фото' },
  { at: 55, label: 'Поиск проблемных зон' },
  { at: 90, label: 'Подбор врачей рядом' },
];

/** Загрузка анализа — перенос макета «фронт/smiles-analysis-loading.html» 1-в-1. */
export default function AnalysisLoadingScreen() {
  const router = useRouter();
  const [p, setP] = useState(0);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulse]);

  useEffect(() => {
    const timer = setInterval(() => {
      setP((prev) => {
        const next = prev + Math.random() * 6 + 2;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => router.replace('/analysis/result'), 500);
          return 100;
        }
        return next;
      });
    }, 260);
    return () => clearInterval(timer);
  }, [router]);

  const badgeStyle = {
    opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }),
    transform: [
      { scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1.06] }) },
    ],
  };

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.center}>
          <View style={styles.badge}>
            <Animated.View style={badgeStyle}>
              <Sparkles size={34} color={f.white} strokeWidth={2} />
            </Animated.View>
          </View>
          <Text style={styles.h}>Анализируем снимки…</Text>
          <Text style={styles.sub}>Обычно занимает ~15 секунд</Text>

          <View style={styles.barWrap}>
            <View style={styles.bar}>
              <View style={[styles.fill, { width: `${p}%` }]} />
            </View>
            <Text style={styles.pct}>{Math.round(p)}%</Text>
          </View>

          <View style={styles.steps}>
            {STEPS.map((s) => {
              const done = p >= s.at;
              const active = !done && p >= s.at - 40;
              return (
                <View key={s.at} style={styles.step}>
                  <View
                    style={[
                      styles.dot,
                      active && styles.dotActive,
                      done && styles.dotDone,
                    ]}
                  >
                    {done && <Check size={12} color={f.white} strokeWidth={2.5} />}
                  </View>
                  <Text
                    style={[styles.stepText, (active || done) && styles.stepTextOn]}
                  >
                    {s.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
  },
  badge: {
    width: 78,
    height: 78,
    borderRadius: 22,
    backgroundColor: f.blue,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: f.blue,
    shadowOpacity: 0.28,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  h: { fontSize: 18, fontFamily: front.font.semibold, color: f.ink, marginTop: 22 },
  sub: { fontSize: 12.5, color: f.muted, marginTop: 6, fontFamily: front.font.regular },

  barWrap: { width: '100%', maxWidth: 250, marginTop: 22 },
  bar: { height: 7, borderRadius: 4, backgroundColor: f.track, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: f.blue, borderRadius: 4 },
  pct: {
    textAlign: 'right',
    fontSize: 11,
    color: f.blue,
    fontFamily: front.font.semibold,
    marginTop: 6,
  },

  steps: { width: '100%', maxWidth: 250, marginTop: 16, gap: 12 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: f.track,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: { borderColor: f.blue },
  dotDone: { backgroundColor: f.green, borderColor: f.green },
  stepText: { fontSize: 13, color: f.tabIdle, fontFamily: front.font.regular },
  stepTextOn: { color: f.ink },
});
