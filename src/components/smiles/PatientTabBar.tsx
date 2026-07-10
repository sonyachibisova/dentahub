import { useRouter } from 'expo-router';
import { Calendar, Camera, House, Map as MapIcon, User } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { front } from '@/theme/front';

const f = front.color;

type IconType = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
type TabKey = 'home' | 'schedule' | 'analysis' | 'clinics' | 'profile';

/** Нижний таббар пациента — общий для «home» и экрана расписания. */
export function PatientTabBar({ active }: { active: TabKey }) {
  const router = useRouter();

  return (
    <View style={styles.tabbar}>
      <Tab icon={House} on={active === 'home'} onPress={() => router.push('/home')} label="Главная" />
      <Tab icon={Calendar} on={active === 'schedule'} onPress={() => router.push('/schedule')} label="Записи" />
      <Tab icon={Camera} on={active === 'analysis'} onPress={() => router.push('/analysis')} label="Анализ фото" />
      <Tab icon={MapIcon} on={active === 'clinics'} onPress={() => router.push('/clinics')} label="Клиники" />
      <Tab icon={User} on={active === 'profile'} onPress={() => router.push('/profile')} label="Профиль" />
    </View>
  );
}

function Tab({
  icon: Icon,
  on,
  onPress,
  label,
}: {
  icon: IconType;
  on: boolean;
  onPress: () => void;
  label: string;
}) {
  return (
    <Pressable onPress={onPress} style={styles.tabBtn} accessibilityLabel={label}>
      <Icon size={22} color={on ? f.ink : f.tabIdle} strokeWidth={2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: f.line,
    backgroundColor: f.card,
  },
  tabBtn: { padding: 4 },
});
