import { useRouter } from 'expo-router';
import {
  Calendar,
  ChevronRight,
  LifeBuoy,
  LogOut,
  Settings,
  Sparkles,
  SquarePen,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { front } from '@/theme/front';

const f = front.color;

export type MenuEntry = {
  icon: ReactNode;
  label: string;
  path?: string;
  badge?: string;
};

type ProfileMenuProps = {
  open: boolean;
  onClose: () => void;
  initials?: string;
  name?: string;
  subtitle?: string;
  role?: string;
  items?: MenuEntry[];
};

const PATIENT_ITEMS: MenuEntry[] = [
  { icon: <SquarePen size={18} color={f.softText} strokeWidth={2} />, label: 'Редактировать профиль', path: '/profile-edit' },
  { icon: <Calendar size={18} color={f.softText} strokeWidth={2} />, label: 'Мои записи', path: '/schedule', badge: '2' },
  { icon: <Sparkles size={18} color={f.softText} strokeWidth={2} />, label: 'Мои AI-оценки', path: '/analysis/result' },
  { icon: <Settings size={18} color={f.softText} strokeWidth={2} />, label: 'Настройки', path: '/settings' },
  { icon: <LifeBuoy size={18} color={f.softText} strokeWidth={2} />, label: 'Помощь и поддержка' },
];

/**
 * Выпадающее меню профиля + модалка выхода — перенос из «фронт/smiles-home.html»
 * и «smiles-doctor-home.html». Рендерится абсолютным оверлеем внутри контейнера экрана.
 */
export function ProfileMenu({
  open,
  onClose,
  initials = 'СЧ',
  name = 'Софья Чибисова',
  subtitle = '+7 900 123-45-67',
  role = 'Пациент',
  items = PATIENT_ITEMS,
}: ProfileMenuProps) {
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);

  function tap(entry: MenuEntry) {
    onClose();
    if (entry.path) router.push(entry.path as never);
  }

  function logout() {
    setConfirm(false);
    onClose();
    router.replace('/');
  }

  return (
    <>
      {open && (
        <>
          <Pressable style={styles.scrim} onPress={onClose} />
          <View style={styles.menu}>
            <View style={styles.mhead}>
              <View style={styles.mava}>
                <Text style={styles.mavaText}>{initials}</Text>
              </View>
              <View style={styles.mwho}>
                <Text style={styles.mname}>{name}</Text>
                <Text style={styles.mphone}>{subtitle}</Text>
              </View>
              <View style={styles.mrole}>
                <Text style={styles.mroleText}>{role}</Text>
              </View>
            </View>

            <View style={styles.mlist}>
              {items.map((entry) => (
                <Pressable
                  key={entry.label}
                  onPress={() => tap(entry)}
                  style={({ pressed }) => [styles.mi, pressed && styles.miPressed]}
                >
                  {entry.icon}
                  <Text style={styles.miLabel}>{entry.label}</Text>
                  {entry.badge ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{entry.badge}</Text>
                    </View>
                  ) : (
                    <ChevronRight size={15} color={f.tabIdle} strokeWidth={2} />
                  )}
                </Pressable>
              ))}
            </View>

            <View style={styles.mdiv} />

            <View style={styles.mlist}>
              <Pressable
                onPress={() => {
                  onClose();
                  setConfirm(true);
                }}
                style={({ pressed }) => [styles.mi, pressed && styles.miPressed]}
              >
                <LogOut size={18} color={f.danger} strokeWidth={2} />
                <Text style={[styles.miLabel, styles.miDanger]}>Выйти из аккаунта</Text>
              </Pressable>
            </View>
          </View>
        </>
      )}

      {confirm && (
        <View style={styles.modal}>
          <View style={styles.box}>
            <View style={styles.mic}>
              <LogOut size={26} color={f.danger} strokeWidth={2} />
            </View>
            <Text style={styles.boxTitle}>Выйти из аккаунта?</Text>
            <Text style={styles.boxText}>
              Вы сможете войти снова в любой момент. Данные профиля сохранятся.
            </Text>
            <Pressable
              onPress={logout}
              style={({ pressed }) => [styles.out, pressed && styles.pressed]}
            >
              <Text style={styles.outText}>Выйти</Text>
            </Pressable>
            <Pressable
              onPress={() => setConfirm(false)}
              style={({ pressed }) => [styles.cancel, pressed && styles.pressedBg]}
            >
              <Text style={styles.cancelText}>Отмена</Text>
            </Pressable>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(17,24,39,0.28)',
    zIndex: 20,
  },
  menu: {
    position: 'absolute',
    top: 66,
    right: 18,
    width: 252,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 18,
    overflow: 'hidden',
    zIndex: 21,
    shadowColor: f.ink,
    shadowOpacity: 0.18,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 18 },
    elevation: 12,
  },
  mhead: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderBottomWidth: 1,
    borderBottomColor: f.line,
  },
  mava: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: f.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mavaText: { fontSize: 15, fontFamily: front.font.semibold, color: f.blue },
  mwho: { flex: 1, minWidth: 0 },
  mname: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  mphone: { fontSize: 11, color: f.muted, marginTop: 1, fontFamily: front.font.regular },
  mrole: {
    backgroundColor: f.blueSoft,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  mroleText: { fontSize: 10, fontFamily: front.font.medium, color: f.blue },

  mlist: { padding: 5 },
  mi: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    padding: 11,
    borderRadius: 11,
  },
  miPressed: { backgroundColor: f.noteBg },
  miLabel: { flex: 1, fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  miDanger: { color: f.danger, fontFamily: front.font.medium },
  badge: {
    backgroundColor: f.blue,
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 1,
  },
  badgeText: { fontSize: 10, fontFamily: front.font.semibold, color: f.white },
  mdiv: { height: 1, backgroundColor: f.line, marginHorizontal: 5 },

  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(17,24,39,0.4)',
    zIndex: 30,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
  },
  box: {
    backgroundColor: f.white,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: f.ink,
    shadowOpacity: 0.25,
    shadowRadius: 46,
    shadowOffset: { width: 0, height: 20 },
    elevation: 16,
  },
  mic: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: f.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxTitle: { fontSize: 18, fontFamily: front.font.semibold, color: f.ink, marginTop: 16 },
  boxText: {
    fontSize: 12.5,
    color: f.muted,
    lineHeight: 19,
    marginTop: 7,
    textAlign: 'center',
    fontFamily: front.font.regular,
  },
  out: {
    width: '100%',
    backgroundColor: f.danger,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  outText: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.white },
  cancel: {
    width: '100%',
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: { fontSize: 14, fontFamily: front.font.medium, color: f.softText },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
