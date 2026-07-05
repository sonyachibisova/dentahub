import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Paperclip } from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, ScreenHeader, StickyFooter } from '@/components/smiles/ui';
import { useSchedule } from '@/features/schedule/ScheduleContext';
import { COMPLEXITY_LABEL, getLot } from '@/features/tender/lots';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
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
      <SafeAreaView style={styles.screen} edges={['top']}>
        <ScreenHeader title="Заявка" onBack={goBack} />
        <View style={styles.center}>
          <Text style={styles.muted}>Лот не найден.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const priceNum = Number(price.replace(/\D/g, ''));
  const belowMedian = priceNum > 0 && priceNum < lot.medianPrice;

  if (submitted) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <View style={styles.center}>
          <View style={styles.checkCircle}>
            <Check size={40} color={tokens.color.white} strokeWidth={3} />
          </View>
          <Text style={styles.successTitle}>Ставка отправлена</Text>
          <Text style={styles.muted}>
            {priceNum.toLocaleString('ru-RU')} ₽ · {lot.title}
          </Text>
          {belowMedian && (
            <Text style={styles.belowHint}>
              Вы предложили ниже медианы — шанс выиграть выше.
            </Text>
          )}
          <Text style={styles.muted}>📅 Демо: запись добавлена в ваше расписание.</Text>
          <View style={styles.successBtns}>
            <PillButton
              label="Открыть расписание"
              variant="lime"
              onPress={() => router.push('/schedule')}
            />
            <PillButton label="Вернуться в ленту" variant="ghost" onPress={goBack} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title={lot.specialization} onBack={goBack} />
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.spec}>{lot.specialization} · {lot.city}</Text>
          <Text style={styles.title}>{lot.title}</Text>

          <View style={styles.aiCard}>
            <Text style={styles.aiLabel}>AI-оценка</Text>
            <Text style={styles.aiText}>{lot.aiSummary}</Text>
            <Text style={styles.aiMeta}>
              Сложность: {COMPLEXITY_LABEL[lot.complexity]} · {lot.photosCount} фото
            </Text>
            <View style={styles.manips}>
              {lot.manipulations.map((m, i) => (
                <Text key={i} style={styles.manip}>•  {m}</Text>
              ))}
            </View>
          </View>

          {lot.hasCT && (
            <View style={styles.ctNote}>
              <Paperclip size={16} color={tokens.color.infoDeep} />
              <Text style={styles.ctNoteText}>
                Пациент приложил КТ-снимок — доступен для просмотра
              </Text>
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
          {belowMedian && (
            <Text style={styles.belowHint}>Ниже медианы — конкурентная ставка.</Text>
          )}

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

        <StickyFooter>
          <PillButton
            label="Отправить предложение"
            variant="lime"
            disabled={priceNum <= 0}
            onPress={() => {
              addFromLot(lot, priceNum);
              setSubmitted(true);
            }}
          />
        </StickyFooter>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
  content: { paddingHorizontal: 20, paddingBottom: 24, gap: 8 },

  spec: {
    fontSize: 12,
    fontFamily: fonts.extrabold,
    color: tokens.color.dentistDeep,
    textTransform: 'uppercase',
  },
  title: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text, lineHeight: 28 },

  aiCard: {
    marginTop: 8,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
    gap: 4,
  },
  aiLabel: {
    fontSize: 12,
    fontFamily: fonts.extrabold,
    color: tokens.color.dentistDeep,
    textTransform: 'uppercase',
  },
  aiText: { fontSize: 15, fontFamily: fonts.regular, color: tokens.color.text, lineHeight: 22 },
  aiMeta: { fontSize: 13, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  manips: { marginTop: 8, gap: 4 },
  manip: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.text },

  ctNote: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: tokens.color.infoSoft,
    borderRadius: 16,
    padding: 14,
  },
  ctNoteText: { flex: 1, fontSize: 14, fontFamily: fonts.bold, color: tokens.color.infoDeep },

  hintBox: {
    marginTop: 12,
    backgroundColor: tokens.color.dentistSoft,
    borderRadius: 16,
    padding: 14,
  },
  hintText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.dentistDeep, lineHeight: 20 },
  hintStrong: { fontFamily: fonts.extrabold },

  fieldLabel: {
    marginTop: 16,
    fontSize: 14,
    fontFamily: fonts.bold,
    color: tokens.color.text,
  },
  input: {
    marginTop: 8,
    backgroundColor: tokens.color.white,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: tokens.color.text,
  },
  inputMulti: { minHeight: 100 },
  belowHint: { marginTop: 6, fontSize: 13, fontFamily: fonts.bold, color: tokens.color.success },

  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: tokens.color.dentist,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: tokens.color.dentist,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  successTitle: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text },
  successBtns: { alignSelf: 'stretch', marginTop: 12, gap: 12 },
  muted: { fontSize: 15, fontFamily: fonts.semibold, color: tokens.color.textMuted, textAlign: 'center' },
});
