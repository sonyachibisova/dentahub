import { useRouter } from 'expo-router';
import { ArrowRight, ChevronLeft, Info, Sparkles } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { front } from '@/theme/front';

const f = front.color;

type Sev = 'easy' | 'mid' | 'hard';
const SEV: Record<Sev, { label: string; bg: string; color: string }> = {
  easy: { label: 'лёгкая', bg: f.greenSoft, color: f.greenText },
  mid: { label: 'средняя', bg: f.amberSoft, color: f.amberText },
  hard: { label: 'сложная', bg: f.dangerSoft, color: f.dangerText },
};

const FINDINGS: { name: string; sev: Sev; conf: number; desc: string }[] = [
  {
    name: 'Возможный кариес',
    sev: 'mid',
    conf: 76,
    desc: 'На жевательном зубе заметно потемнение фиссур — возможен кариес. Нужен осмотр и, вероятно, снимок.',
  },
  {
    name: 'Зубной камень',
    sev: 'easy',
    conf: 88,
    desc: 'У линии дёсен видны отложения. Решается профессиональной чисткой.',
  },
];

const PLAN = [
  { n: '1', title: 'Осмотр стоматолога', sub: 'подтвердить находки, снимок' },
  { n: '2', title: 'Профгигиена', sub: 'чистка камня, ~3 900 ₽' },
  { n: '3', title: 'Лечение кариеса', sub: 'при подтверждении, от 4 200 ₽' },
];

/** Результаты анализа — перенос макета «фронт/smiles-analysis-result.html» 1-в-1. */
export default function AnalysisResultScreen() {
  const router = useRouter();

  return (
    <View style={styles.app}>
      <View style={styles.appInner}>
        <SafeAreaView edges={['top']} style={styles.heroSafe}>
          <View style={styles.hero}>
            <View style={styles.heroBlob} />
            <View style={styles.topbar}>
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [styles.back, pressed && styles.pressed]}
                accessibilityLabel="Назад"
              >
                <ChevronLeft size={19} color={f.white} strokeWidth={2} />
              </Pressable>
              <View style={styles.tag}>
                <Sparkles size={13} color={f.white} strokeWidth={2} />
                <Text style={styles.tagText}>AI-ОЦЕНКА</Text>
              </View>
            </View>
            <Text style={styles.verdict}>Есть что показать врачу</Text>
            <Text style={styles.lead}>
              2 находки на снимках. Ничего срочного, но осмотр желателен.
            </Text>
            <View style={styles.pills}>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Сложность: средняя</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>Уверенность 82%</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.secT}>Вероятные находки</Text>
          {FINDINGS.map((find) => {
            const sev = SEV[find.sev];
            return (
              <View key={find.name} style={styles.find}>
                <View style={styles.findTop}>
                  <Text style={styles.findName}>{find.name}</Text>
                  <View style={[styles.badge, { backgroundColor: sev.bg }]}>
                    <Text style={[styles.badgeText, { color: sev.color }]}>
                      {sev.label}
                    </Text>
                  </View>
                </View>
                <View style={styles.conf}>
                  <Text style={styles.confLabel}>уверенность</Text>
                  <Text style={styles.confVal}>{find.conf}%</Text>
                </View>
                <View style={styles.bar}>
                  <View style={[styles.barFill, { width: `${find.conf}%` }]} />
                </View>
                <Text style={styles.desc}>{find.desc}</Text>
              </View>
            );
          })}

          <Text style={[styles.secT, styles.secGap]}>Ориентировочный план</Text>
          {PLAN.map((step, i) => (
            <View key={step.n} style={styles.step}>
              <View style={styles.rail}>
                <View style={styles.num}>
                  <Text style={styles.numText}>{step.n}</Text>
                </View>
                {i < PLAN.length - 1 && <View style={styles.line} />}
              </View>
              <View style={styles.stepBody}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepSub}>{step.sub}</Text>
              </View>
            </View>
          ))}

          <View style={styles.note}>
            <Info size={16} color={f.muted} strokeWidth={2} />
            <Text style={styles.noteText}>
              Это не диагноз. AI-оценка носит справочный характер и не заменяет
              консультацию врача.
            </Text>
          </View>
        </ScrollView>

        <SafeAreaView edges={['bottom']} style={styles.ctaWrap}>
          <Pressable
            onPress={() => router.push('/tender')}
            style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
          >
            <Text style={styles.ctaText}>Подобрать варианты лечения</Text>
            <ArrowRight size={17} color={f.white} strokeWidth={2} />
          </Pressable>
        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  heroSafe: { backgroundColor: f.blue },
  hero: {
    backgroundColor: f.blue,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 22,
    overflow: 'hidden',
  },
  heroBlob: {
    position: 'absolute',
    right: -30,
    top: -24,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  topbar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  back: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tagText: { fontSize: 12, letterSpacing: 0.6, color: f.white, opacity: 0.85, fontFamily: front.font.regular },
  verdict: {
    fontSize: 21,
    fontFamily: front.font.semibold,
    color: f.white,
    marginTop: 14,
    letterSpacing: -0.2,
  },
  lead: { fontSize: 12.5, color: f.white, opacity: 0.9, marginTop: 6, lineHeight: 18, fontFamily: front.font.regular },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  pill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  pillText: { fontSize: 12, color: f.white, fontFamily: front.font.regular },

  content: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 20 },
  secT: { fontSize: 16, fontFamily: front.font.semibold, color: f.ink, marginBottom: 12 },
  secGap: { marginTop: 20 },

  find: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 15,
    marginBottom: 11,
  },
  findTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  findName: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.ink },
  badge: { borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 11, fontFamily: front.font.medium },
  conf: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 5,
  },
  confLabel: { fontSize: 11, color: f.muted, fontFamily: front.font.regular },
  confVal: { fontSize: 11, color: f.blue, fontFamily: front.font.semibold },
  bar: { height: 7, borderRadius: 4, backgroundColor: f.track, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: f.blue, borderRadius: 4 },
  desc: { fontSize: 11.5, color: f.softText, lineHeight: 18, marginTop: 11, fontFamily: front.font.regular },

  step: { flexDirection: 'row', gap: 12 },
  rail: { alignItems: 'center' },
  num: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: f.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numText: { fontSize: 12, fontFamily: front.font.semibold, color: f.blue },
  line: { width: 2, flex: 1, backgroundColor: f.line },
  stepBody: { paddingBottom: 14, flex: 1 },
  stepTitle: { fontSize: 13.5, fontFamily: front.font.medium, color: f.ink },
  stepSub: { fontSize: 11.5, color: f.muted, marginTop: 2, fontFamily: front.font.regular },

  note: {
    flexDirection: 'row',
    gap: 9,
    alignItems: 'flex-start',
    backgroundColor: f.noteBg,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 6,
  },
  noteText: { flex: 1, fontSize: 11, color: f.noteText, lineHeight: 17, fontFamily: front.font.regular },

  ctaWrap: {
    backgroundColor: f.card,
    borderTopWidth: 1,
    borderTopColor: f.line,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 14,
  },
  cta: {
    backgroundColor: f.blue,
    borderRadius: 16,
    paddingVertical: 16,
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
  ctaText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
