import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { tokens } from '@/theme/tokens';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoMark}>🦷</Text>
          </View>
          <Text style={styles.brand}>SMILES</Text>
          <Text style={styles.taglineStrong}>Уверенная улыбка — умная забота</Text>
          <Text style={styles.tagline}>
            Загрузите фото — врачи предложат варианты лечения, план и стоимость.
          </Text>
        </View>

        <Pressable style={styles.emergency} onPress={() => router.push('/emergency')}>
          <View style={styles.emergencyIconWrap}>
            <Text style={styles.emergencyIcon}>🚨</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.emergencyTitle}>Острая боль</Text>
            <Text style={styles.emergencySub}>Срочная помощь — врач примет сегодня</Text>
          </View>
          <Text style={styles.emergencyArrow}>›</Text>
        </Pressable>

        <View style={styles.actions}>
          <Button label="Я пациент" tone="client" onPress={() => router.push('/patient')} />
          <Button label="Я врач / клиника" tone="dentist" onPress={() => router.push('/dentist')} />
        </View>

        <Text style={styles.disclaimer}>
          Оценка по фото — информационная и не заменяет очный осмотр.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: tokens.color.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: tokens.spacing.lg, gap: tokens.spacing.md },
  hero: { alignItems: 'center', gap: tokens.spacing.sm, marginBottom: tokens.spacing.lg },
  logoBadge: {
    width: 96, height: 96, borderRadius: tokens.radius.lg,
    backgroundColor: tokens.color.client, alignItems: 'center', justifyContent: 'center',
    marginBottom: tokens.spacing.sm, ...tokens.shadow.card,
  },
  logoMark: { fontSize: 48 },
  brand: { fontSize: tokens.font.sizeXxl, fontWeight: tokens.font.weightBold, color: tokens.color.text, letterSpacing: 2 },
  taglineStrong: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightMedium, color: tokens.color.text },
  tagline: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, textAlign: 'center', lineHeight: 22 },

  emergency: {
    flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.md,
    backgroundColor: tokens.color.dangerSoft, borderRadius: tokens.radius.lg, padding: tokens.spacing.md,
  },
  emergencyIconWrap: { width: 44, height: 44, borderRadius: tokens.radius.md, backgroundColor: tokens.color.white, alignItems: 'center', justifyContent: 'center' },
  emergencyIcon: { fontSize: 22 },
  emergencyTitle: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.danger },
  emergencySub: { fontSize: tokens.font.sizeXs, color: '#9A3412' },
  emergencyArrow: { fontSize: tokens.font.sizeXl, color: tokens.color.danger },

  actions: { width: '100%', gap: tokens.spacing.md },
  disclaimer: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, textAlign: 'center', marginTop: tokens.spacing.lg, lineHeight: 18 },
});
