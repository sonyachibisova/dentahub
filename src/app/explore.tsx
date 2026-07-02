import { Redirect } from 'expo-router';

// Экран-остаток из шаблона больше не используется — перенаправляем на главный.
export default function Explore() {
  return <Redirect href="/" />;
}
