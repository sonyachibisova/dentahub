import { useRouter, type Href } from 'expo-router';

/**
 * Надёжный «Назад»: если есть куда вернуться — возвращается,
 * иначе уходит на запасной экран (чтобы не было ошибки GO_BACK).
 */
export function useBackTo(fallback: Href) {
  const router = useRouter();
  return () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallback);
    }
  };
}
