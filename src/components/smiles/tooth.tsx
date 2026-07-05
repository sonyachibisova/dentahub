import Svg, { Path } from 'react-native-svg';

/** Иконка-зуб из макета v0 (components/smiles/screens/onboarding.tsx → ToothMark). */
export function ToothMark({
  size = 24,
  color = '#ffffff',
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill={color}>
      <Path d="M12 3C9.5 3 8.6 4 6.7 4 4.8 4 3 5.4 3 8.2c0 2.2.8 4 1.5 6.4C5 16.6 5.4 21 7 21c1.4 0 1.6-3.2 2.4-5.1.4-1 1.1-1.6 2.6-1.6s2.2.6 2.6 1.6C15.4 17.8 15.6 21 17 21c1.6 0 2-4.4 2.5-6.4.7-2.4 1.5-4.2 1.5-6.4C21 5.4 19.2 4 17.3 4 15.4 4 14.5 3 12 3Z" />
    </Svg>
  );
}
