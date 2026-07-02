import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { analyzePhotos } from '@/features/request/analyze';
import { getComplaint } from '@/features/request/complaints';
import { useRequest } from '@/features/request/RequestContext';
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
  low: { bg: '#E7F6EC', text: tokens.color.success },
  medium: { bg: '#FFF4E5', text: tokens.color.warning },
  high: { bg: '#FDE8E8', text: tokens.color.danger },
};

const sevStyle = (s: Severity) => ({ backgroundColor: SEV_COLORS[s].bg });
const sevTextStyle = (s: Severity) => ({ color: SEV_COLORS[s].text });

export default function AnalysisStep() {
  const router = useRouter();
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
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={tokens.color.brand} />
        <Text style={styles.loadingText}>Анализируем снимки…</Text>
        <Text style={styles.loadingSub}>
          Нейросеть оценивает {getComplaint(complaintId)?.label.toLowerCase()}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Предварительная оценка</Text>

        <View style={styles.complexityChip}>
          <Text style={styles.complexityText}>
            Сложность: {COMPLEXITY_LABEL[aiResult.complexity]}
          </Text>
        </View>

        {aiResult.summary ? (
          <Text style={styles.summary}>{aiResult.summary}</Text>
        ) : null}

        <Text style={styles.section}>Вероятные находки</Text>
        {aiResult.findings.map((f, i) => (
          <View key={i} style={styles.findingCard}>
            <View style={styles.findingHead}>
              <Text style={styles.findingTitle}>{f.title}</Text>
              <Text style={styles.confidence}>{Math.round(f.confidence * 100)}%</Text>
            </View>
            {f.severity ? (
              <View style={[styles.sevChip, sevStyle(f.severity)]}>
                <Text style={[styles.sevText, sevTextStyle(f.severity)]}>
                  {SEVERITY_LABEL[f.severity]}
                </Text>
              </View>
            ) : null}
            <Text style={styles.findingDetail}>{f.detail}</Text>
          </View>
        ))}

        <Text style={styles.section}>Ориентировочный план</Text>
        <View style={styles.manipCard}>
          {aiResult.manipulations.map((m, i) => (
            <Text key={i} style={styles.manipItem}>
              •  {m}
            </Text>
          ))}
        </View>

        {aiResult.recommendation ? (
          <>
            <Text style={styles.section}>Рекомендация</Text>
            <View style={styles.recommendCard}>
              <Text style={styles.recommendText}>{aiResult.recommendation}</Text>
            </View>
          </>
        ) : null}

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ Это не диагноз, а информационная оценка для подбора вариантов лечения.
            Окончательный план лечения — после очного осмотра.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button label="Подобрать варианты лечения" onPress={() => router.push('/request/tender')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    backgroundColor: tokens.color.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing.md,
    padding: tokens.spacing.lg,
  },
  loadingText: { fontSize: tokens.font.sizeLg, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  loadingSub: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, textAlign: 'center' },

  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.md },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  complexityChip: {
    alignSelf: 'flex-start',
    backgroundColor: tokens.color.brandLight,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.xs,
  },
  complexityText: { color: tokens.color.brandDark, fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightMedium },
  section: {
    fontSize: tokens.font.sizeMd,
    fontWeight: tokens.font.weightBold,
    color: tokens.color.text,
    marginTop: tokens.spacing.md,
  },
  summary: {
    fontSize: tokens.font.sizeMd,
    color: tokens.color.text,
    lineHeight: 24,
    marginTop: tokens.spacing.xs,
  },
  sevChip: {
    alignSelf: 'flex-start',
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 2,
  },
  sevText: { fontSize: tokens.font.sizeXs, fontWeight: tokens.font.weightMedium },
  recommendCard: {
    backgroundColor: tokens.color.brandLight,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
  },
  recommendText: { fontSize: tokens.font.sizeMd, color: tokens.color.brandDark, lineHeight: 22 },
  findingCard: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  findingHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  findingTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium, color: tokens.color.text, flex: 1 },
  confidence: { fontSize: tokens.font.sizeSm, color: tokens.color.brand, fontWeight: tokens.font.weightBold },
  findingDetail: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 20 },
  manipCard: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    gap: tokens.spacing.xs,
    ...tokens.shadow.card,
  },
  manipItem: { fontSize: tokens.font.sizeMd, color: tokens.color.text, lineHeight: 26 },
  disclaimer: {
    backgroundColor: '#FFF7ED',
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    marginTop: tokens.spacing.md,
  },
  disclaimerText: { fontSize: tokens.font.sizeSm, color: '#9A3412', lineHeight: 20 },
  footer: {
    padding: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
});
