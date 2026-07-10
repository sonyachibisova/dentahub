import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import {
  Camera,
  ChevronLeft,
  Lightbulb,
  Plus,
  Sparkles,
  X,
} from 'lucide-react-native';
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
import { PatientTabBar } from '@/components/smiles/PatientTabBar';
import { front } from '@/theme/front';

const f = front.color;
const MAX = 5;
const SYMPTOMS = ['Ноет', 'Острая боль', 'От холодного', 'Кровит десна', 'Скол', 'Чувствительность'];

/** AI-анализ (фото + симптомы) — перенос макета «фронт/smiles-analysis.html» 1-в-1. */
export default function AnalysisScreen() {
  const router = useRouter();
  const [photos, setPhotos] = useState<string[]>([]);
  const [active, setActive] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  async function pickLibrary() {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.8,
    });
    if (!res.canceled) {
      setPhotos((p) => [...p, ...res.assets.map((a) => a.uri)].slice(0, MAX));
    }
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!res.canceled) {
      setPhotos((p) => [...p, res.assets[0].uri].slice(0, MAX));
    }
  }

  function removePhoto(uri: string) {
    setPhotos((p) => p.filter((x) => x !== uri));
  }

  function toggleSymptom(s: string) {
    setActive((a) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]));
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
          <Text style={styles.title}>AI-анализ</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Фото */}
          <View style={styles.secH}>
            <Text style={styles.secT}>Фото проблемной зоны</Text>
            <Text style={styles.secS}>3–5 фото</Text>
          </View>
          <View style={styles.tip}>
            <Lightbulb size={17} color={f.blue} strokeWidth={2} />
            <Text style={styles.tipText}>
              Хороший свет, телефон близко, зуб в фокусе. Чем чётче — тем точнее оценка.
            </Text>
          </View>

          <View style={styles.photos}>
            {photos.map((uri) => (
              <View key={uri} style={styles.photo}>
                <Image source={{ uri }} style={styles.photoImg} />
                <Pressable
                  onPress={() => removePhoto(uri)}
                  hitSlop={6}
                  style={styles.rm}
                  accessibilityLabel="Удалить"
                >
                  <X size={10} color={f.white} strokeWidth={2.5} />
                </Pressable>
              </View>
            ))}
            {photos.length < MAX && (
              <Pressable onPress={pickLibrary} style={styles.add} accessibilityLabel="Добавить фото">
                <Plus size={20} color={f.blue} strokeWidth={2} />
                <Text style={styles.addText}>Добавить</Text>
              </Pressable>
            )}
          </View>

          <Pressable
            onPress={takePhoto}
            style={({ pressed }) => [styles.camBtn, pressed && styles.pressedBg]}
          >
            <Camera size={17} color={f.blue} strokeWidth={2} />
            <Text style={styles.camBtnText}>Сделать фото камерой</Text>
          </Pressable>

          <View style={styles.hr} />

          {/* Симптомы */}
          <View style={styles.secH}>
            <Text style={styles.secT}>Опишите симптомы</Text>
            <Text style={styles.secS}>необязательно</Text>
          </View>
          <View style={styles.chips}>
            {SYMPTOMS.map((s) => {
              const on = active.includes(s);
              return (
                <Pressable
                  key={s}
                  onPress={() => toggleSymptom(s)}
                  style={[styles.chip, on && styles.chipOn]}
                >
                  <Text style={[styles.chipText, on && styles.chipTextOn]}>{s}</Text>
                </Pressable>
              );
            })}
          </View>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Например: ноет нижний зуб справа 3 дня, больно от холодного…"
            placeholderTextColor={f.tabIdle}
            multiline
            style={styles.ta}
          />
        </ScrollView>

        <View style={styles.submitWrap}>
          <Pressable
            onPress={() => router.push('/analysis/loading')}
            style={({ pressed }) => [styles.submit, pressed && styles.pressed]}
          >
            <Sparkles size={18} color={f.white} strokeWidth={2} />
            <Text style={styles.submitText}>Получить AI-оценку</Text>
          </Pressable>
        </View>

        <SafeAreaView edges={['bottom']} style={styles.tabSafe}>
          <PatientTabBar active="analysis" />
        </SafeAreaView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabSafe: { backgroundColor: f.card },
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

  content: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 16 },

  secH: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  secT: { fontSize: 16, fontFamily: front.font.semibold, color: f.ink },
  secS: { fontSize: 11.5, color: f.muted, fontFamily: front.font.regular },

  tip: {
    flexDirection: 'row',
    gap: 9,
    alignItems: 'flex-start',
    backgroundColor: f.tipBg,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 11,
    marginBottom: 14,
  },
  tipText: {
    flex: 1,
    fontSize: 11.5,
    color: f.tipText,
    lineHeight: 17,
    fontFamily: front.font.regular,
  },

  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photo: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 14,
    backgroundColor: '#e7edf6',
    overflow: 'hidden',
  },
  photoImg: { width: '100%', height: '100%' },
  rm: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: f.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  add: {
    width: '31.5%',
    aspectRatio: 1,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: f.dashed,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  addText: { fontSize: 10, color: f.blue, fontFamily: front.font.regular },

  camBtn: {
    marginTop: 11,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  camBtnText: { fontSize: 13, fontFamily: front.font.medium, color: f.ink },

  hr: { height: 1, backgroundColor: f.line, marginVertical: 20 },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  chipOn: { borderColor: f.blue, backgroundColor: f.tipBg },
  chipText: { fontSize: 12, color: f.softText, fontFamily: front.font.regular },
  chipTextOn: { color: f.blue, fontFamily: front.font.medium },

  ta: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 16,
    padding: 13,
    minHeight: 82,
    fontSize: 12.5,
    color: f.ink,
    lineHeight: 18,
    textAlignVertical: 'top',
    fontFamily: front.font.regular,
  },

  submitWrap: { paddingHorizontal: 18, paddingVertical: 18 },
  submit: {
    backgroundColor: f.blue,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.26,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  submitText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
