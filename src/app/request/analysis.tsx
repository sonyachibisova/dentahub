import { useRouter } from 'expo-router';
import { Sparkles, TriangleAlert } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, SectionTitle, StickyFooter } from '@/components/smiles/ui';
import { analyzePhotos } from '@/features/request/analyze';
import { getComplaint } from '@/features/request/complaints';
import { useRequest } from '@/features/request/RequestContext';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const COMPLEXITY_LABEL: Record<string, string> = {
  low: 'низкая',
  medium: 'средняя',
  high: 'высокая',
};

type Severity = 'low' | 'medium' | 'high';

const SEVERITY_LABEL: Record<Severity, string> = {
  low: 'лёгкая',
  medium: 'средняя',
  high: 'серьёзная',
};

const SEV_COLORS: Record<Severity, { bg: string; text: string }> = {
  low: { bg: tokens.color.successSoft, text: tokens.color.success },
  medium: { bg: tokens.color.warningSoft, text: tokens.color.warning },
  high: { bg: 'rgba(239,68,68,0.1)', text: tokens.color.danger },
};

export default function AnalysisStep() {
  const router = useRouter();
  const goBack = useBackTo('/request/describe');
  const { complaintId, photos, description, aiResult, setAiResult } = useRequest();
  const [loading, setLoading] = useState(!aiResult);

  useEffect(() => {
    if (aiResult) return;
    let active = true;
    (async () => {
      const result = await analyzePhotos({ complaintId, photos, description });
      if (active) {
        setAiResult(result);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading || !aiResult) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <View style={styles.loadingWrap}>
          <View style={styles.loaderCircle}>
            <ActivityIndicator size="large" color={tokens.color.info} />
          </View>
          <Text style={styles.loadingTitle}>Анализируем снимки…</Text>
          <Text style={styles.loadingSub}>
            Нейросеть оценивает: {getComplaint(complaintId)?.label.toLowerCase()}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Предварительная оценка" onBack={goBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.complexityChip}>
          <Sparkles size={16} color={tokens.color.warning} />
          <Text style={styles.complexityText}>
            Сложность: {COMPLEXITY_LABEL[aiResult.complexity]}
          </Text>
        </View>

        {aiResult.summary ? <Text style={styles.summary}>{aiResult.summary}</Text> : null}

        <SectionTitle style={styles.section}>Вероятные находки</SectionTitle>
        <View style={styles.stack}>
          {aiResult.findings.map((f, i) => (
            <View key={i} style={styles.findingCard}>
              <View style={styles.findingHead}>
                <Text style={styles.findingTitle}>{f.title}</Text>
                {f.severity ? (
                  <View style={[styles.sevChip, { backgroundColor: SEV_COLORS[f.severity].bg }]}>
                    <Text style={[styles.sevText, { color: SEV_COLORS[f.severity].text }]}>
                      {SEVERITY_LABEL[f.severity]}
                    </Text>
                  </View>
                ) : null}
              </View>
              <View style={styles.confRow}>
                <Text style={styles.confLabel}>уверенность</Text>
                <Text style={styles.confLabel}>{Math.round(f.confidence * 100)}%</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: `${Math.round(f.confidence * 100)}%` }]} />
              </View>
              <Text style={styles.findingNote}>{f.detail}</Text>
            </View>
          ))}
        </View>

        <SectionTitle style={styles.section}>Ориентировочный план</SectionTitle>
        <View style={styles.planStack}>
          {aiResult.manipulations.map((m, i) => (
            <View key={i} style={styles.planItem}>
              <View style={styles.planCheck}>
                <Text style={styles.planCheckText}>✓</Text>
              </View>
              <Text style={styles.planText}>{m}</Text>
            </View>
          ))}
        </View>

        {aiResult.recommendation ? (
          <>
            <SectionTitle style={styles.section}>Рекомендация</SectionTitle>
            <Text style={styles.recommend}>{aiResult.recommendation}</Text>
          </>
        ) : null}

        <View style={styles.disclaimer}>
          <TriangleAlert size={20} color={tokens.color.warning} />
          <Text style={styles.disclaimerText}>
            Это не диагноз, а информационная оценка для подбора вариантов лечения.
            Окончательный план лечения — после очного осмотра.
          </Text>
        </View>
      </ScrollView>

      <StickyFooter>
        <PillButton
          label="Подобрать варианты лечения"
          onPress={() => router.push('/request/tender')}
        />
      </StickyFooter>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },

  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  loaderCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: tokens.color.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: { marginTop: 24, fontSize: 20, fontFamily: fonts.extrabold, color: tokens.color.text },
  loadingSub: {
    marginTop: 8,
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: tokens.color.textMuted,
    textAlign: 'center',
  },

  complexityChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: tokens.color.warningSoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  complexityText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.warning },
  summary: { marginTop: 12, fontSize: 16, fontFamily: fonts.regular, color: tokens.color.text, lineHeight: 24 },

  section: { marginTop: 24, marginBottom: 12 },
  stack: { gap: 12 },
  findingCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  findingHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  findingTitle: { flex: 1, fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text, lineHeight: 20 },
  sevChip: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  sevText: { fontSize: 12, fontFamily: fonts.bold },
  confRow: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  confLabel: { fontSize: 12, fontFamily: fonts.bold, color: tokens.color.textMuted },
  barTrack: {
    marginTop: 4,
    height: 8,
    borderRadius: 999,
    backgroundColor: tokens.color.surface,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 999, backgroundColor: tokens.color.info },
  findingNote: { marginTop: 12, fontSize: 14, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 20 },

  planStack: { gap: 8 },
  planItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 24,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  planCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: tokens.color.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  planCheckText: { fontSize: 12, fontFamily: fonts.bold, color: tokens.color.info },
  planText: { flex: 1, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.text, lineHeight: 20 },

  recommend: { fontSize: 16, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 24 },

  disclaimer: {
    marginTop: 24,
    flexDirection: 'row',
    gap: 12,
    borderRadius: 24,
    backgroundColor: tokens.color.warningSoft,
    padding: 16,
  },
  disclaimerText: { flex: 1, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.text, lineHeight: 20 },
});
