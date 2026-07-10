import { Image, StyleSheet, View } from 'react-native';

/**
 * Логотип «smilee» для верха экранов со светлым фоном.
 * Не используется на экранах с синим hero сверху (там фон под лого синий).
 */
export function BrandLogo({ align = 'center' }: { align?: 'center' | 'left' }) {
  return (
    <View style={[styles.wrap, align === 'left' && styles.left]}>
      <Image
        source={require('@/assets/images/smilee-logo.png')}
        style={styles.img}
        resizeMode="contain"
        accessibilityLabel="smilee"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    // фикс. положение лого — одинаково на всех страницах:
    // левый край 22, верх 26 (совпадает с home/стартовой, где лого
    // центрируется относительно аватара 46px: 18 + (46−29)/2 ≈ 26)
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 10,
    alignItems: 'center',
  },
  left: { alignItems: 'flex-start' },
  // фикс. размер лого — как на стартовой /
  img: { width: 112, height: 29 },
});
