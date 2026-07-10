import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Camera, ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { front } from '@/theme/front';

const f = front.color;

const FIELDS = [
  { key: 'first', label: 'Имя', value: 'Софья', keyboard: 'default' as const },
  { key: 'last', label: 'Фамилия', value: 'Чибисова', keyboard: 'default' as const },
  { key: 'phone', label: 'Телефон', value: '+7 900 123-45-67', keyboard: 'phone-pad' as const },
  { key: 'email', label: 'Email', value: 'sonya.chibisova177@gmail.com', keyboard: 'email-address' as const },
  { key: 'birth', label: 'Дата рождения', value: '14.03.1998', keyboard: 'default' as const },
];

/** Редактировать профиль — перенос макета «фронт/smiles-profile-edit.html» 1-в-1. */
export default function ProfileEditScreen() {
  const router = useRouter();
  const [photo, setPhoto] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(FIELDS.map((x) => [x.key, x.value]))
  );

  async function changePhoto() {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!res.canceled) setPhoto(res.assets[0].uri);
  }

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top']} style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.back, pressed && styles.pressedBg]}
            accessibilityLabel="Назад"
          >
            <ChevronLeft size={20} color={f.softText} strokeWidth={2} />
          </Pressable>
          <Text style={styles.title}>Редактировать профиль</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.avaWrap}>
            <View style={styles.ava}>
              <View style={styles.pic}>
                {photo ? (
                  <Image source={{ uri: photo }} style={styles.picImg} />
                ) : (
                  <Text style={styles.picText}>СЧ</Text>
                )}
              </View>
              <Pressable onPress={changePhoto} style={styles.edit} accessibilityLabel="Изменить фото">
                <Camera size={15} color={f.blue} strokeWidth={2} />
              </Pressable>
            </View>
            <Pressable onPress={changePhoto}>
              <Text style={styles.lbl}>Изменить фото</Text>
            </Pressable>
          </View>

          {FIELDS.map((field) => (
            <View key={field.key} style={styles.field}>
              <Text style={styles.fieldLabel}>{field.label}</Text>
              <TextInput
                value={values[field.key]}
                onChangeText={(t) => setValues((v) => ({ ...v, [field.key]: t }))}
                keyboardType={field.keyboard}
                style={styles.input}
                placeholderTextColor={f.muted}
              />
            </View>
          ))}
        </ScrollView>

        <SafeAreaView edges={['bottom']} style={styles.foot}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.save, pressed && styles.pressed]}
          >
            <Text style={styles.saveText}>Сохранить</Text>
          </Pressable>
        </SafeAreaView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  header: {
    paddingHorizontal: 22,
    paddingTop: 4,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 20, fontFamily: front.font.semibold, color: f.ink, letterSpacing: -0.2 },

  content: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 20 },

  avaWrap: { alignItems: 'center', paddingTop: 8, paddingBottom: 4 },
  ava: { position: 'relative' },
  pic: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: f.blue,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  picImg: { width: '100%', height: '100%' },
  picText: { fontSize: 28, fontFamily: front.font.semibold, color: f.white },
  edit: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lbl: { fontSize: 12.5, color: f.blue, fontFamily: front.font.medium, marginTop: 10 },

  field: { marginTop: 14 },
  fieldLabel: { fontSize: 11, color: f.muted, marginHorizontal: 2, marginBottom: 6, fontFamily: front.font.regular },
  input: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 13.5,
    color: f.ink,
    fontFamily: front.font.regular,
  },

  foot: {
    backgroundColor: f.card,
    borderTopWidth: 1,
    borderTopColor: f.line,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 14,
  },
  save: {
    backgroundColor: f.blue,
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: f.blue,
    shadowOpacity: 0.24,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  saveText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
