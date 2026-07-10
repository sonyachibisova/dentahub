import Svg, { Path } from 'react-native-svg';

/**
 * Контурная иконка-зуб в стиле lucide/Tabler (stroke) — перенос символа
 * #i-tooth из макетов «фронт». Используется на плитках и в карточках клиник.
 */
export function ToothOutline({
  size = 24,
  color = 'currentColor',
  strokeWidth = 2,
}: {
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <Svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <Path
        d="M12 5.5c-1.5 -1.6 -3.5 -2.1 -5.5 -1.3c-2.1 .9 -3 3.2 -2.4 5.4c.3 1.1 .6 2.2 .9 3.3c.4 1.6 .7 3.6 1.3 5.2c.3 .8 .8 1.4 1.7 1.4c1 0 1.3 -.8 1.5 -1.8c.2 -1 .4 -2.4 1 -2.4c.6 0 .8 1.4 1 2.4c.2 1 .5 1.8 1.5 1.8c.9 0 1.4 -.6 1.7 -1.4c.6 -1.6 .9 -3.6 1.3 -5.2c.3 -1.1 .6 -2.2 .9 -3.3c.6 -2.2 -.3 -4.5 -2.4 -5.4c-2 -.8 -4 -.3 -5.5 1.3z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
