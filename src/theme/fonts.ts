/**
 * Семейства шрифта Nunito (как в макете v0, где используется next/font Nunito).
 * В React Native начертания подключаются как отдельные семейства — поэтому
 * вместо fontWeight в стилях указываем конкретное семейство.
 */
export const fonts = {
  regular: 'Nunito_400Regular',
  medium: 'Nunito_500Medium',
  semibold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
  extrabold: 'Nunito_800ExtraBold',
} as const;

export type FontFamilyKey = keyof typeof fonts;

/**
 * Семейства шрифта Inter — используются в новом оформлении (папка «фронт»):
 * стартовый экран, вход/регистрация и главная пациента.
 */
export const interFonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
} as const;

export type InterFontKey = keyof typeof interFonts;
