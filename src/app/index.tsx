import { useRouter } from 'expo-router';
import {
  ArrowRight,
  Camera,
  HeartPulse,
  MapPin,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react-native';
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

import { front } from '@/theme/front';

/**
 * Стартовый экран — перенос макета «фронт/smiles-start.html» 1-в-1.
 * Шрифт Inter, синий акцент, серый фон приложения.
 */
export default function StartScreen() {
  const router = useRouter();
  const f = front.color;

  return (
    <SafeAreaView style={styles.app} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.appInner}>
          {/* header */}
          <View style={styles.header}>
            <Image
              source={require('@/assets/images/smilee-logo.png')}
              style={styles.brandLogo}
              resizeMode="contain"
              accessibilityLabel="smilee"
            />
          </View>

          <View style={styles.content}>
            {/* AI hero */}
            <View style={styles.hero}>
              <View style={styles.heroBlob} />
              <View style={styles.tag}>
                <Sparkles size={13} color={f.white} strokeWidth={2} />
                <Text style={styles.tagText}>AI-АНАЛИЗ</Text>
              </View>
              <Text style={styles.heroTitle}>
                Сфотографируйте зубы —{'\n'}получите план и цену
              </Text>
              <Pressable
                onPress={() => router.push('/analysis')}
                style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
              >
                <Camera size={16} color={f.blue} strokeWidth={2} />
                <Text style={styles.ctaText}>Начать анализ</Text>
              </Pressable>
            </View>

            {/* choice */}
            <Text style={styles.choiceTitle}>Как продолжить?</Text>
            <Text style={styles.choiceSub}>
              Выберите, чтобы войти или зарегистрироваться
            </Text>

            <View style={styles.choice}>
              <PathCard
                iconBg={f.blueSoft}
                icon={<HeartPulse size={22} color={f.blue} strokeWidth={2} />}
                title="Я пациент"
                subtitle="Запись, анализ фото, план лечения"
                onPress={() => router.push('/auth?role=patient')}
              />
              <PathCard
                iconBg={f.softBg}
                icon={
                  <Stethoscope size={22} color={f.softText} strokeWidth={2} />
                }
                title="Я врач"
                subtitle="Приём пациентов и заявки"
                onPress={() => router.push('/auth?role=doctor')}
              />
            </View>

            {/* острая боль */}
            <Pressable
              onPress={() => router.push('/emergency')}
              style={({ pressed }) => [styles.pain, pressed && styles.pressed]}
            >
              <View style={styles.painBlob} />
              <View style={styles.tag}>
                <Zap size={13} color={f.white} strokeWidth={2} />
                <Text style={styles.painTag}>СРОЧНАЯ ПОМОЩЬ</Text>
              </View>
              <Text style={styles.painTitle}>
                Острая боль? Врач примет вас сегодня
              </Text>
              <Text style={styles.painSub}>
                Дежурные клиники рядом · без записи
              </Text>
              <View style={styles.painCta}>
                <MapPin size={16} color={f.red} strokeWidth={2} />
                <Text style={styles.painCtaText}>Найти врача сейчас</Text>
              </View>
            </Pressable>

            <Text style={styles.legalNote}>
              Результат анализа не сохранится в профиле
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PathCard({
  iconBg,
  icon,
  title,
  subtitle,
  onPress,
}: {
  iconBg: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.path, pressed && styles.pressed]}
    >
      <View style={[styles.pathIc, { backgroundColor: iconBg }]}>{icon}</View>
      <View style={styles.pathInfo}>
        <Text style={styles.pathTitle}>{title}</Text>
        <Text style={styles.pathSub}>{subtitle}</Text>
      </View>
      <View style={styles.pathGo}>
        <ArrowRight size={17} color={front.color.softText} strokeWidth={2} />
      </View>
    </Pressable>
  );
}

const f = front.color;

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  scroll: { flexGrow: 1 },
  appInner: {
    flex: 1,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandLg: {
    fontSize: 22,
    fontFamily: front.font.semibold,
    letterSpacing: -0.2,
    color: f.ink,
  },
  brandLogo: {
    width: 112,
    height: 29,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: { paddingHorizontal: 18, paddingTop: 14 },

  hero: {
    backgroundColor: f.blue,
    borderRadius: front.radius.hero,
    padding: 20,
    overflow: 'hidden',
    shadowColor: f.blue,
    shadowOpacity: 0.22,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
  heroBlob: {
    position: 'absolute',
    right: -28,
    top: -28,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  tagText: {
    fontSize: 11,
    letterSpacing: 0.7,
    color: f.white,
    opacity: 0.85,
    fontFamily: front.font.medium,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: front.font.medium,
    color: f.white,
    marginTop: 9,
    lineHeight: 25,
  },
  cta: {
    marginTop: 16,
    alignSelf: 'flex-start',
    backgroundColor: f.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ctaText: { fontSize: 14, fontFamily: front.font.semibold, color: f.blue },

  choiceTitle: {
    fontSize: 15,
    fontFamily: front.font.semibold,
    color: f.ink,
    marginTop: 26,
    marginHorizontal: 4,
    marginBottom: 4,
  },
  choiceSub: {
    fontSize: 12.5,
    color: f.muted,
    marginHorizontal: 4,
    marginBottom: 14,
    fontFamily: front.font.regular,
  },

  choice: { gap: 12 },
  path: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: front.radius.card,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  pathIc: {
    width: 46,
    height: 46,
    borderRadius: front.radius.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathInfo: { flex: 1, minWidth: 0 },
  pathTitle: { fontSize: 15, fontFamily: front.font.medium, color: f.ink },
  pathSub: {
    fontSize: 11.5,
    color: f.muted,
    marginTop: 2,
    fontFamily: front.font.regular,
  },
  pathGo: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pain: {
    backgroundColor: f.red,
    borderRadius: front.radius.hero,
    padding: 20,
    marginTop: 12,
    overflow: 'hidden',
    shadowColor: f.red,
    shadowOpacity: 0.2,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
  painBlob: {
    position: 'absolute',
    right: -28,
    top: -28,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  painTag: {
    fontSize: 11,
    letterSpacing: 0.7,
    color: f.white,
    opacity: 0.9,
    fontFamily: front.font.medium,
  },
  painTitle: {
    fontSize: 19,
    fontFamily: front.font.medium,
    color: f.white,
    marginTop: 9,
    lineHeight: 24,
  },
  painSub: {
    fontSize: 12.5,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 7,
    fontFamily: front.font.regular,
  },
  painCta: {
    marginTop: 16,
    alignSelf: 'flex-start',
    backgroundColor: f.white,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  painCtaText: { fontSize: 14, fontFamily: front.font.semibold, color: f.red },

  legalNote: {
    textAlign: 'center',
    fontSize: 11,
    color: f.muted,
    marginTop: 16,
    paddingBottom: 24,
    fontFamily: front.font.regular,
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 22,
    marginHorizontal: 4,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: f.line },
  dividerText: { color: f.muted, fontSize: 12, fontFamily: front.font.regular },

  scan: {
    borderWidth: 1,
    borderColor: f.dashed,
    borderStyle: 'dashed',
    backgroundColor: f.white,
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  scanText: { fontSize: 14, fontFamily: front.font.medium, color: f.ink },
  footNote: {
    textAlign: 'center',
    fontSize: 11,
    color: f.muted,
    paddingTop: 6,
    paddingBottom: 24,
    paddingHorizontal: 20,
    fontFamily: front.font.regular,
  },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
