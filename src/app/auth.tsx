import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Eye,
  EyeOff,
  HeartPulse,
  Lock,
  Stethoscope,
  User,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { front } from '@/theme/front';

/**
 * Экран входа / регистрации — перенос макета «фронт/smiles-auth.html» 1-в-1.
 * Роль (пациент/врач) приходит параметром ?role=, переключатель «Вход/Регистрация».
 */
export default function AuthScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ role?: string }>();
  const isDoctor = params.role === 'doctor';
  const f = front.color;

  const [mode, setMode] = useState<'login' | 'reg'>('login');
  const [showPass, setShowPass] = useState(false);
  const isReg = mode === 'reg';

  const title = isReg ? 'Создать профиль' : 'С возвращением';
  const subtitle = isReg
    ? isDoctor
      ? 'Регистрация врача'
      : 'Зарегистрируйтесь как пациент'
    : 'Войдите в свой профиль';

  function submit() {
    router.push(isDoctor ? '/doctor-home' : '/home');
  }

  return (
    <SafeAreaView style={styles.app} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.appInner}>
          {/* top nav */}
          <View style={styles.topnav}>
            <Pressable
              onPress={() => router.back()}
              style={styles.back}
              accessibilityLabel="Назад"
            >
              <ArrowLeft size={19} color={f.softText} strokeWidth={2} />
            </Pressable>
            <View style={styles.rolePill}>
              {isDoctor ? (
                <Stethoscope size={15} color={f.blue} strokeWidth={2} />
              ) : (
                <HeartPulse size={15} color={f.blue} strokeWidth={2} />
              )}
              <Text style={styles.rolePillText}>
                {isDoctor ? 'Врач' : 'Пациент'}
              </Text>
            </View>
          </View>

          <View style={styles.content}>
            <Image
              source={require('@/assets/images/smilee-logo.png')}
              style={styles.brandLogo}
              resizeMode="contain"
              accessibilityLabel="smilee"
            />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>

            {/* segmented toggle */}
            <View style={styles.seg}>
              <Pressable
                onPress={() => setMode('login')}
                style={[styles.segBtn, !isReg && styles.segBtnOn]}
              >
                <Text style={[styles.segText, !isReg && styles.segTextOn]}>
                  Вход
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setMode('reg')}
                style={[styles.segBtn, isReg && styles.segBtnOn]}
              >
                <Text style={[styles.segText, isReg && styles.segTextOn]}>
                  Регистрация
                </Text>
              </Pressable>
            </View>

            {/* form */}
            <View style={styles.form}>
              {isReg && (
                <Field label="Имя">
                  <User size={18} color={f.muted} strokeWidth={2} />
                  <TextInput
                    placeholder="Как вас зовут"
                    placeholderTextColor={f.placeholder}
                    style={styles.input}
                  />
                </Field>
              )}

              <Field label="Логин">
                <AtSign size={18} color={f.muted} strokeWidth={2} />
                <TextInput
                  placeholder="Логин или e-mail"
                  placeholderTextColor={f.placeholder}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={styles.input}
                />
              </Field>

              <Field label="Пароль">
                <Lock size={18} color={f.muted} strokeWidth={2} />
                <TextInput
                  placeholder="Введите пароль"
                  placeholderTextColor={f.placeholder}
                  secureTextEntry={!showPass}
                  style={[styles.input, styles.inputPass]}
                />
                <Pressable
                  onPress={() => setShowPass((s) => !s)}
                  style={styles.eye}
                  accessibilityLabel="Показать пароль"
                >
                  {showPass ? (
                    <EyeOff size={19} color={f.muted} strokeWidth={2} />
                  ) : (
                    <Eye size={19} color={f.muted} strokeWidth={2} />
                  )}
                </Pressable>
              </Field>

              {!isReg && <Text style={styles.forgot}>Забыли пароль?</Text>}

              <Pressable
                onPress={submit}
                style={({ pressed }) => [
                  styles.submit,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.submitText}>
                  {isReg ? 'Зарегистрироваться' : 'Войти'}
                </Text>
                <ArrowRight size={17} color={f.white} strokeWidth={2} />
              </Pressable>
            </View>

            {/* swap */}
            <Text style={styles.swapLine}>
              {isReg ? 'Уже есть аккаунт? ' : 'Нет аккаунта? '}
              <Text
                style={styles.swapLink}
                onPress={() => setMode(isReg ? 'login' : 'reg')}
              >
                {isReg ? 'Войти' : 'Зарегистрироваться'}
              </Text>
            </Text>

            <Text style={styles.foot}>
              Продолжая, вы принимаете условия использования SMILES
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWrap}>{children}</View>
    </View>
  );
}

const f = front.color;

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  scroll: { flexGrow: 1 },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  topnav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 4,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: front.radius.ctrl,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rolePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: f.blueSoft,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: front.radius.pill,
  },
  rolePillText: {
    fontSize: 12.5,
    color: f.blue,
    fontFamily: front.font.medium,
  },

  content: { paddingHorizontal: 22, paddingTop: 12 },
  brand: { fontSize: 12, color: f.muted, marginBottom: 6, fontFamily: front.font.regular },
  // фикс. размер лого — как на остальных страницах (стартовая /)
  brandLogo: { width: 112, height: 29, marginBottom: 10 },
  title: {
    fontSize: 24,
    fontFamily: front.font.semibold,
    color: f.ink,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 13,
    color: f.muted,
    marginTop: 7,
    fontFamily: front.font.regular,
  },

  seg: {
    flexDirection: 'row',
    backgroundColor: f.line,
    borderRadius: 16,
    padding: 4,
    marginTop: 22,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segBtnOn: {
    backgroundColor: f.white,
    shadowColor: f.ink,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  segText: {
    fontSize: 13.5,
    color: f.softText,
    fontFamily: front.font.medium,
  },
  segTextOn: { color: f.ink },

  form: { marginTop: 20, gap: 14 },
  field: {},
  fieldLabel: {
    fontSize: 12,
    color: f.softText,
    marginBottom: 7,
    marginLeft: 3,
    fontFamily: front.font.medium,
  },
  inputWrap: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: front.radius.field,
    paddingLeft: 15,
    paddingRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingLeft: 11,
    fontSize: 14,
    color: f.ink,
    fontFamily: front.font.regular,
  },
  inputPass: { paddingRight: 34 },
  eye: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  forgot: {
    textAlign: 'right',
    fontSize: 12,
    color: f.blue,
    marginTop: 2,
    fontFamily: front.font.regular,
  },
  submit: {
    marginTop: 8,
    backgroundColor: f.blue,
    paddingVertical: 15,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.22,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  submitText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  swapLine: {
    textAlign: 'center',
    fontSize: 13,
    color: f.muted,
    marginTop: 18,
    fontFamily: front.font.regular,
  },
  swapLink: { color: f.blue, fontFamily: front.font.medium },

  foot: {
    textAlign: 'center',
    fontSize: 11,
    color: f.muted,
    paddingHorizontal: 24,
    paddingTop: 20,
    fontFamily: front.font.regular,
  },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
