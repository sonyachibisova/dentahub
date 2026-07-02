import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { roleColors, tokens, type Role } from '@/theme/tokens';

type Variant = 'primary' | 'secondary' | 'ghost' | 'ink';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  /** Сценарий: клиент (мятный), стоматолог (лайм), поставщик (лаванда), доп. (голубой) */
  tone?: Role | 'danger';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  tone = 'client',
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const v = getVariantStyles(variant, tone);

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        v.container,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.label.color} />
      ) : (
        <Text style={[styles.label, v.label]}>{label}</Text>
      )}
    </Pressable>
  );
}

function getVariantStyles(
  variant: Variant,
  tone: Role | 'danger'
): { container: ViewStyle; label: { color: string } } {
  const c =
    tone === 'danger'
      ? { accent: tokens.color.danger, soft: tokens.color.dangerSoft, deep: tokens.color.danger }
      : roleColors[tone];

  switch (variant) {
    case 'primary':
      // Пастельная заливка с тёмным текстом — как в референсах.
      // Для danger оставляем насыщенный красный с белым текстом.
      return tone === 'danger'
        ? { container: { backgroundColor: c.accent }, label: { color: tokens.color.white } }
        : { container: { backgroundColor: c.accent }, label: { color: tokens.color.ink } };
    case 'secondary':
      return {
        container: { backgroundColor: c.soft },
        label: { color: c.deep },
      };
    case 'ink':
      // Тёмная контрастная кнопка — для размещения на цветных карточках
      return {
        container: { backgroundColor: tokens.color.ink },
        label: { color: tokens.color.white },
      };
    case 'ghost':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: tokens.color.border,
        },
        label: { color: tokens.color.text },
      };
  }
}

const styles = StyleSheet.create({
  base: {
    height: 56,
    borderRadius: tokens.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.lg,
    flexDirection: 'row',
  },
  label: {
    fontSize: tokens.font.sizeMd,
    fontWeight: tokens.font.weightMedium,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.45,
  },
});
