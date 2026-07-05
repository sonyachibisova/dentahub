import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRight, Stethoscope, User } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

/**
 * Экран onboarding — перенос «точь в точь» с макета v0
 * (components/smiles/screens/onboarding.tsx).
 * Визуал переписан на нативные компоненты, вся навигация проекта сохранена.
 */
export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={[tokens.color.infoSoft, tokens.color.white]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Лого + бренд */}
          <View style={styles.logoRow}>
            <View style={styles.logoBadge}>
              <ToothMark />
            </View>
            <Text style={styles.brand}>SMILES</Text>
          </View>

          {/* Иллюстрация */}
          <View style={styles.illustration}>
            <Image
              source={require('../../assets/images/smiles-tooth.png')}
              style={styles.illustrationImage}
              resizeMode="cover"
              accessibilityLabel="Иллюстрация здорового зуба"
            />
          </View>

          {/* Заголовок и подзаголовок */}
          <Text style={styles.title}>Уверенная улыбка — умная забота</Text>
          <Text style={styles.subtitle}>
            Загрузите фото — врачи предложат варианты лечения, план и стоимость.
          </Text>

          {/* Острая боль */}
          <Pressable
            onPress={() => router.push('/emergency')}
            style={({ pressed }) => [
              styles.emergency,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.emergencyEmoji}>🚨</Text>
            <View style={styles.flex1}>
              <Text style={styles.emergencyTitle}>Острая боль</Text>
              <Text style={styles.emergencySub}>
                Срочная помощь — врач примет сегодня
              </Text>
            </View>
            <ChevronRight size={20} color={tokens.color.white} />
          </Pressable>

          {/* Роли */}
          <View style={styles.roles}>
            <RoleCard
              soft={tokens.color.clientSoft}
              icon={<User size={24} color={tokens.color.client} />}
              title="Я пациент"
              onPress={() => router.push('/patient')}
            />
            <RoleCard
              soft={tokens.color.dentistSoft}
              icon={<Stethoscope size={24} color={tokens.color.dentist} />}
              title="Я врач / клиника"
              onPress={() => router.push('/dentist')}
            />
          </View>

          <Text style={styles.disclaimer}>
            Оценка по фото — информационная и не заменяет очный осмотр.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

function RoleCard({
  soft,
  icon,
  title,
  onPress,
}: {
  soft: string;
  icon: ReactNode;
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.roleCard,
        { backgroundColor: soft },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.roleIcon}>{icon}</View>
      <Text style={styles.roleTitle}>{title}</Text>
      <ChevronRight size={20} color={tokens.color.textMuted} />
    </Pressable>
  );
}

function ToothMark() {
  return (
    <Svg viewBox="0 0 24 24" width={24} height={24} fill={tokens.color.white}>
      <Path d="M12 3C9.5 3 8.6 4 6.7 4 4.8 4 3 5.4 3 8.2c0 2.2.8 4 1.5 6.4C5 16.6 5.4 21 7 21c1.4 0 1.6-3.2 2.4-5.1.4-1 1.1-1.6 2.6-1.6s2.2.6 2.6 1.6C15.4 17.8 15.6 21 17 21c1.6 0 2-4.4 2.5-6.4.7-2.4 1.5-4.2 1.5-6.4C21 5.4 19.2 4 17.3 4 15.4 4 14.5 3 12 3Z" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
  },

  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: tokens.color.info,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: tokens.color.info,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  brand: {
    fontSize: 24,
    fontFamily: fonts.extrabold,
    letterSpacing: -0.5,
    color: tokens.color.text,
  },

  illustration: {
    width: 224,
    height: 224,
    borderRadius: 36,
    backgroundColor: tokens.color.infoSoft,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
  illustrationImage: { width: '100%', height: '100%' },

  title: {
    fontSize: 30,
    fontFamily: fonts.extrabold,
    lineHeight: 34,
    color: tokens.color.text,
  },
  subtitle: {
    marginTop: 12,
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: tokens.color.textMuted,
  },

  emergency: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 40,
    backgroundColor: tokens.color.danger,
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: tokens.color.danger,
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  emergencyEmoji: { fontSize: 24 },
  flex1: { flex: 1 },
  emergencyTitle: {
    fontSize: 16,
    fontFamily: fonts.extrabold,
    color: tokens.color.white,
  },
  emergencySub: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: tokens.color.white,
    opacity: 0.9,
  },

  roles: { marginTop: 16, gap: 12 },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderRadius: 40,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  roleIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: fonts.extrabold,
    color: tokens.color.text,
  },

  disclaimer: {
    marginTop: 24,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 18,
    color: tokens.color.textMuted,
  },

  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
});
