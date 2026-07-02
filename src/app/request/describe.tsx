import { useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { StepHeader } from '@/components/ui/StepHeader';
import { useRequest } from '@/features/request/RequestContext';
import { tokens } from '@/theme/tokens';

export default function DescribeStep() {
  const router = useRouter();
  const { description, setDescription } = useRequest();

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <StepHeader title="Опишите симптомы" step={3} total={4} />

        <Text style={styles.hint}>
          Кратко: когда началось, что усиливает боль, что уже пробовали. Это помогает
          врачам точнее оценить случай.
        </Text>

        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Например: ноет нижний зуб справа 3 дня, больно от холодного…"
          placeholderTextColor={tokens.color.textMuted}
          multiline
          textAlignVertical="top"
          style={styles.input}
        />
      </View>

      <View style={styles.footer}>
        <Button label="Получить AI-оценку" onPress={() => router.push('/request/analysis')} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { flex: 1, padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.lg },
  hint: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, lineHeight: 22 },
  input: {
    flex: 1,
    minHeight: 160,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    padding: tokens.spacing.md,
    fontSize: tokens.font.sizeMd,
    color: tokens.color.text,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
  },
  footer: {
    padding: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
  },
});
