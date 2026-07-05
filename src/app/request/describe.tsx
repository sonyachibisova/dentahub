import { useRouter } from 'expo-router';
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

import { PillButton, SmilesStepHeader, StickyFooter } from '@/components/smiles/ui';
import { useRequest } from '@/features/request/RequestContext';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function DescribeStep() {
  const router = useRouter();
  const goBack = useBackTo('/request/photos');
  const { description, setDescription } = useRequest();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <SmilesStepHeader step={3} title="Опишите симптомы" onBack={goBack} />
          <View style={styles.body}>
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
              numberOfLines={7}
              textAlignVertical="top"
              style={styles.input}
            />
          </View>
        </ScrollView>

        <StickyFooter>
          <PillButton
            label="Получить AI-оценку"
            onPress={() => router.push('/request/analysis')}
          />
        </StickyFooter>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },
  body: { paddingHorizontal: 20, paddingVertical: 16, gap: 16 },
  hint: { fontSize: 15, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 22 },
  input: {
    minHeight: 180,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 22,
    color: tokens.color.text,
  },
});
