import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Camera, Plus, X } from 'lucide-react-native';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, SmilesStepHeader, StickyFooter } from '@/components/smiles/ui';
import { useRequest } from '@/features/request/RequestContext';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

const TILE = (Dimensions.get('window').width - 40 - 24) / 3;
const ADD_TILE = TILE / 2.5;

/** Превращает выбранное фото в data-URL, чтобы отправить нейросети. */
async function assetToDataUrl(asset: ImagePicker.ImagePickerAsset): Promise<string> {
  if (asset.base64) {
    return `data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}`;
  }
  if (asset.uri.startsWith('data:')) {
    return asset.uri;
  }
  const resp = await fetch(asset.uri);
  const blob = await resp.blob();
  return await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}

export default function PhotosStep() {
  const router = useRouter();
  const goBack = useBackTo('/request/problem');
  const { photos, addPhoto, removePhoto } = useRequest();

  async function pickFromLibrary() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 5,
      quality: 0.6,
      base64: true,
    });
    if (!result.canceled) {
      for (const a of result.assets) {
        addPhoto(await assetToDataUrl(a));
      }
    }
  }

  async function takePhoto() {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.6, base64: true });
    if (!result.canceled) {
      for (const a of result.assets) {
        addPhoto(await assetToDataUrl(a));
      }
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SmilesStepHeader
          step={2}
          title="Сделайте 3–5 фото проблемной зоны"
          onBack={goBack}
        />
        <View style={styles.body}>
          <Text style={styles.hint}>
            Снимайте при хорошем свете, держите телефон близко. Чем чётче снимки, тем
            точнее оценка.
          </Text>

          <View style={styles.grid}>
            {photos.map((uri) => (
              <View key={uri} style={styles.thumbWrap}>
                <Image source={{ uri }} style={styles.thumb} contentFit="cover" />
                <Pressable style={styles.remove} onPress={() => removePhoto(uri)}>
                  <X size={14} color={tokens.color.white} strokeWidth={3} />
                </Pressable>
              </View>
            ))}

            {photos.length < 5 && (
              <Pressable style={styles.addTile} onPress={pickFromLibrary}>
                <Plus size={18} color={tokens.color.info} />
                <Text style={styles.addText}>Добавить</Text>
              </Pressable>
            )}
          </View>

          <Pressable
            onPress={takePhoto}
            style={({ pressed }) => [styles.cameraBtn, pressed && styles.pressed]}
          >
            <Camera size={20} color={tokens.color.text} />
            <Text style={styles.cameraText}>Сделать фото камерой</Text>
          </Pressable>
        </View>
      </ScrollView>

      <StickyFooter>
        <Text style={styles.counter}>Добавлено фото: {photos.length}</Text>
        <PillButton
          label="Далее"
          disabled={photos.length === 0}
          onPress={() => router.push('/request/describe')}
        />
      </StickyFooter>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  body: { paddingHorizontal: 20, paddingVertical: 16 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  hint: { fontSize: 15, fontFamily: fonts.regular, color: tokens.color.textMuted, lineHeight: 22 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16 },
  thumbWrap: {
    width: TILE,
    height: TILE,
    borderRadius: 24,
    overflow: 'hidden',
  },
  thumb: { width: '100%', height: '100%' },
  remove: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: tokens.color.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTile: {
    width: ADD_TILE,
    height: ADD_TILE,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(59,130,246,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  addText: { fontSize: 10, fontFamily: fonts.bold, color: tokens.color.info },

  cameraBtn: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    paddingVertical: 14,
  },
  cameraText: { fontSize: 15, fontFamily: fonts.bold, color: tokens.color.text },

  counter: {
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.bold,
    color: tokens.color.textMuted,
  },
});
