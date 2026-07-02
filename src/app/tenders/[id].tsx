import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { COMPLEXITY_LABEL, getLot } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

export default function TenderDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lot = getLot(id);
  const { addFromLot } = useSchedule();
  const goBack = useBackTo('/tenders');

  const [price, setPrice] = useState('');
  const [plan, setPlan] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!lot) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Лот не найден.</Text>
        <Button label="Назад" variant="ghost" onPress={goBack} />
      </View>
    );
  }

  const priceNum = Number(price.replace(/\D/g, ''));
  const belowMedian = priceNum > 0 && priceNum < lot.medianPrice;

  if (submitted) {
    return (
      <View style={styles.center}>
        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.successTitle}>Ставка отправлена</Text>
        <Text style={styles.muted}>
          {priceNum.toLocaleString('ru-RU')} ₽ · {lot.title}
        </Text>
        {belowMedian && (
          <Text style={styles.belowHint}>Вы предложили ниже медианы — шанс выиграть выше.</Text>
        )}
        <Text style={styles.muted}>📅 Демо: запись добавлена в ваше расписание.</Text>
        <Button label="Открыть расписание" tone="supplier" onPress={() => router.push('/schedule')} />
        <Button label="Вернуться в ленту" variant="ghost" onPress={goBack} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.spec}>{lot.specialization} · {lot.city}</Text>
        <Text style={styles.title}>{lot.title}</Text>

        <View style={styles.aiCard}>
          <Text style={styles.aiLabel}>AI-оценка</Text>
          <Text style={styles.aiText}>{lot.aiSummary}</Text>
          <Text style={styles.aiMeta}>Сложность: {COMPLEXITY_LABEL[lot.complexity]} · {lot.photosCount} фото</Text>
          <View style={styles.manips}>
            {lot.manipulations.map((m, i) => (
              <Text key={i} style={styles.manip}>•  {m}</Text>
            ))}
          </View>
        </View>

        {lot.hasCT && (
          <View style={styles.ctNote}>
            <Text style={styles.ctNoteText}>📎 Пациент приложил КТ-снимок — доступен для просмотра</Text>
          </View>
        )}

        <View style={styles.hintBox}>
          <Text style={styles.hintText}>
            💡 Анонимный ориентир: медиана предложений сейчас{' '}
            <Text style={styles.hintStrong}>{lot.medianPrice.toLocaleString('ru-RU')} ₽</Text>.
            Уже {lot.offersCount} ставок.
          </Text>
        </View>

        <Text style={styles.fieldLabel}>Ваша цена, ₽</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          placeholder="например, 6000"
          placeholderTextColor={tokens.color.textMuted}
          keyboardType="numeric"
          style={styles.input}
        />
        {belowMedian && <Text style={styles.belowHint}>Ниже медианы — конкурентная ставка.</Text>}

        <Text style={styles.fieldLabel}>План лечения (коротко)</Text>
        <TextInput
          value={plan}
          onChangeText={setPlan}
          placeholder="Этапы, сроки, материалы, гарантия…"
          placeholderTextColor={tokens.color.textMuted}
          multiline
          textAlignVertical="top"
          style={[styles.input, styles.inputMulti]}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Отправить предложение"
          tone="supplier"
          disabled={priceNum <= 0}
          onPress={() => {
            addFromLot(lot, priceNum);
            setSubmitted(true);
          }}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  center: { flex: 1, backgroundColor: tokens.color.background, alignItems: 'center', justifyContent: 'center', gap: tokens.spacing.md, padding: tokens.spacing.lg },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.supplierDeep, fontWeight: tokens.font.weightMedium, marginBottom: tokens.spacing.sm },
  spec: { fontSize: tokens.font.sizeXs, color: tokens.color.supplierDeep, fontWeight: tokens.font.weightBold, textTransform: 'uppercase' },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  aiCard: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: tokens.spacing.xs, marginTop: tokens.spacing.sm, ...tokens.shadow.card },
  aiLabel: { fontSize: tokens.font.sizeXs, color: tokens.color.supplierDeep, fontWeight: tokens.font.weightBold, textTransform: 'uppercase' },
  aiText: { fontSize: tokens.font.sizeMd, color: tokens.color.text, lineHeight: 22 },
  aiMeta: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  manips: { marginTop: tokens.spacing.xs, gap: 2 },
  manip: { fontSize: tokens.font.sizeSm, color: tokens.color.text },
  ctNote: { backgroundColor: tokens.color.infoSoft, borderRadius: tokens.radius.md, padding: tokens.spacing.md, marginTop: tokens.spacing.sm },
  ctNoteText: { fontSize: tokens.font.sizeSm, color: tokens.color.infoDeep, fontWeight: tokens.font.weightMedium },
  hintBox: { backgroundColor: tokens.color.supplierSoft, borderRadius: tokens.radius.md, padding: tokens.spacing.md, marginTop: tokens.spacing.sm },
  hintText: { fontSize: tokens.font.sizeSm, color: tokens.color.supplierDeep, lineHeight: 20 },
  hintStrong: { fontWeight: tokens.font.weightBold },
  fieldLabel: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium, marginTop: tokens.spacing.md },
  input: {
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    padding: tokens.spacing.md,
    fontSize: tokens.font.sizeMd,
    color: tokens.color.text,
  },
  inputMulti: { minHeight: 100 },
  belowHint: { fontSize: tokens.font.sizeXs, color: tokens.color.success, fontWeight: tokens.font.weightMedium },
  footer: { padding: tokens.spacing.lg, borderTopWidth: 1, borderTopColor: tokens.color.border },
  checkCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: tokens.color.supplier, alignItems: 'center', justifyContent: 'center', ...tokens.shadow.card },
  check: { color: tokens.color.ink, fontSize: 38, fontWeight: tokens.font.weightBold },
  successTitle: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  muted: { fontSize: tokens.font.sizeMd, color: tokens.color.textMuted, textAlign: 'center' },
});
