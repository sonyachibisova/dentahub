import { ChevronLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

/** Единый UI-кит, повторяющий components/smiles/ui.tsx и phone.tsx из макета v0. */

type PillVariant = 'primary' | 'mint' | 'lime' | 'success' | 'danger' | 'ghost';

const PILL: Record<PillVariant, { bg: string; fg: string }> = {
  primary: { bg: tokens.color.info, fg: tokens.color.white },
  mint: { bg: tokens.color.client, fg: tokens.color.white },
  lime: { bg: tokens.color.dentist, fg: tokens.color.white },
  success: { bg: tokens.color.success, fg: tokens.color.white },
  danger: { bg: tokens.color.danger, fg: tokens.color.white },
  ghost: { bg: tokens.color.surface, fg: tokens.color.text },
};

export function PillButton({
  label,
  onPress,
  disabled,
  variant = 'primary',
  iconLeft,
  iconRight,
  style,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: PillVariant;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const v = PILL[variant];
  const shadow =
    variant === 'ghost'
      ? null
      : {
          shadowColor: v.bg,
          shadowOpacity: 0.25,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 8 },
          elevation: 5,
        };
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.pill,
        { backgroundColor: v.bg },
        shadow,
        pressed && !disabled && styles.pressed,
        disabled && styles.pillDisabled,
        style,
      ]}
    >
      {iconLeft}
      <Text style={[styles.pillLabel, { color: v.fg }]}>{label}</Text>
      {iconRight}
    </Pressable>
  );
}

export function BackButton({
  onPress,
  tone = 'dark',
}: {
  onPress?: () => void;
  tone?: 'dark' | 'light';
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel="Назад"
      style={({ pressed }) => [
        styles.backBtn,
        tone === 'light' ? styles.backBtnLight : styles.backBtnDark,
        pressed && styles.pressed,
      ]}
    >
      <ChevronLeft
        size={20}
        color={tone === 'light' ? tokens.color.white : tokens.color.text}
      />
    </Pressable>
  );
}

export function ScreenHeader({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <View style={styles.header}>
      {onBack ? <BackButton onPress={onBack} /> : <View style={styles.hSpacer} />}
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      {right ?? <View style={styles.hSpacer} />}
    </View>
  );
}

export function SmilesStepHeader({
  step,
  title,
  onBack,
  total = 4,
}: {
  step: number;
  title: string;
  onBack?: () => void;
  total?: number;
}) {
  return (
    <View style={styles.stepWrap}>
      <View style={styles.stepTop}>
        <BackButton onPress={onBack} />
        <Text style={styles.stepCounter}>
          Шаг {step} из {total}
        </Text>
      </View>
      <View style={styles.segments}>
        {Array.from({ length: total }, (_, i) => i + 1).map((i) => (
          <View
            key={i}
            style={[styles.segment, i <= step ? styles.segmentOn : styles.segmentOff]}
          />
        ))}
      </View>
      <Text style={styles.stepTitle}>{title}</Text>
    </View>
  );
}

export function StickyFooter({ children }: { children: ReactNode }) {
  return <View style={styles.footer}>{children}</View>;
}

export function SectionTitle({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[styles.sectionTitle, style]}>{children}</Text>;
}

export function Chip({
  label,
  active,
  onPress,
  tone = 'primary',
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  tone?: 'primary' | 'mint' | 'lime' | 'neutral';
}) {
  const activeBg =
    tone === 'mint'
      ? tokens.color.client
      : tone === 'lime'
        ? tokens.color.dentist
        : tone === 'neutral'
          ? tokens.color.text
          : tokens.color.info;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active
          ? { backgroundColor: activeBg, borderColor: activeBg }
          : styles.chipOff,
        pressed && { opacity: 0.85 },
      ]}
    >
      <Text
        style={[
          styles.chipLabel,
          { color: active ? tokens.color.white : tokens.color.textMuted },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <Text style={styles.stars}>
      <Text style={styles.starGlyph}>★ </Text>
      {rating.toFixed(1)}
    </Text>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },

  pill: {
    height: 56,
    borderRadius: tokens.radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  pillLabel: { fontSize: 16, fontFamily: fonts.extrabold },
  pillDisabled: { opacity: 0.45 },

  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnDark: { backgroundColor: tokens.color.surface },
  backBtnLight: { backgroundColor: 'rgba(255,255,255,0.2)' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  hSpacer: { width: 36, height: 36 },
  headerTitle: { flex: 1, fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.text },

  stepWrap: { paddingHorizontal: 20, paddingTop: 8 },
  stepTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  stepCounter: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.textMuted },
  segments: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  segment: { flex: 1, height: 6, borderRadius: 999 },
  segmentOn: { backgroundColor: tokens.color.info },
  segmentOff: { backgroundColor: tokens.color.border },
  stepTitle: { fontSize: 24, fontFamily: fonts.extrabold, color: tokens.color.text, lineHeight: 28 },

  footer: {
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  sectionTitle: { fontSize: 18, fontFamily: fonts.extrabold, color: tokens.color.text },

  chip: {
    height: 34,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOff: { borderColor: tokens.color.border, backgroundColor: tokens.color.white },
  chipLabel: { fontSize: 14, lineHeight: 18, fontFamily: fonts.bold, includeFontPadding: false },

  stars: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text },
  starGlyph: { color: '#FBBF24' },
});
