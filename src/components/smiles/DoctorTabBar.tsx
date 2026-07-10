import { useRouter } from 'expo-router';
import { Calendar, House, Inbox, LayoutList, User } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { front } from '@/theme/front';

const f = front.color;

type IconType = ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
type TabKey = 'home' | 'calendar' | 'inbox' | 'feed' | 'profile';

/** Нижний таббар врача — общий для «doctor-home» и «doctor-feed». */
export function DoctorTabBar({ active }: { active: TabKey }) {
  const router = useRouter();

  return (
    <View style={styles.tabbar}>
      <Tab icon={House} on={active === 'home'} onPress={() => router.push('/doctor-home')} label="Главная" />
      <Tab icon={Calendar} on={active === 'calendar'} onPress={() => router.push('/schedule?role=doctor')} label="Календарь" />
      <Tab icon={Inbox} on={active === 'inbox'} onPress={() => router.push('/doctor-requests')} label="Заявки" badge="3" />
      <Tab icon={LayoutList} on={active === 'feed'} onPress={() => router.push('/doctor-feed')} label="Лента" />
      <Tab icon={User} on={active === 'profile'} onPress={() => router.push('/clinic?role=doctor')} label="Профиль" />
    </View>
  );
}

function Tab({
  icon: Icon,
  on,
  onPress,
  label,
  badge,
}: {
  icon: IconType;
  on: boolean;
  onPress: () => void;
  label: string;
  badge?: string;
}) {
  return (
    <Pressable onPress={onPress} style={styles.tabBtn} accessibilityLabel={label}>
      <Icon size={22} color={on ? f.ink : f.tabIdle} strokeWidth={2} />
      {badge ? (
        <View style={styles.dot}>
          <Text style={styles.dotText}>{badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: f.line,
    backgroundColor: f.card,
  },
  tabBtn: { padding: 4 },
  dot: {
    position: 'absolute',
    top: -2,
    right: -4,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: f.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  dotText: { fontSize: 9, fontFamily: front.font.semibold, color: f.white },
});
