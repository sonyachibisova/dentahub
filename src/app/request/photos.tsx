import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { StepHeader } from '@/components/ui/StepHeader';
import { useRequest } from '@/features/request/RequestContext';
import { tokens } from '@/theme/tokens';

/** Превращает выбранное фото в data-URL, чтобы отправить нейросети. */
async function assetToDataUrl(asset: ImagePicker.ImagePickerAsset): Promise<string> {
  if (asset.base64) {
    return `data:${asset.mimeType ?? 'image/jpeg'};base64,${asset.base64}`;
  }
  if (asset.uri.startsWith('data:')) {
    return asset.uri;
  }
  // Запасной путь (веб): читаем blob и конвертируем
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
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StepHeader title="Сделайте 3–5 фото проблемной зоны" step={2} total={4} />

        <Text style={styles.hint}>
          Снимайте при хорошем свете, держите телефон близко. Чем чётче снимки, тем
          точнее оценка.
        </Text>

        <View style={styles.grid}>
          {photos.map((uri) => (
            <View key={uri} style={styles.thumbWrap}>
              <Image source={{ uri }} style={styles.thumb} contentFit="cover" />
              <Pressable style={styles.remove} onPress={() => removePhoto(uri)}>
                <Text style={styles.removeText}>✕</Text>
              </Pressable>
            </View>
          ))}

          {photos.length < 5 && (
            <Pressable style={styles.addTile} onPress={pickFromLibrary}>
              <Text style={styles.addPlus}>＋</Text>
              <Text style={styles.addText}>Добавить</Text>
            </Pressable>
          )}
        </View>

        <Button label="Сделать фото камерой" variant="ghost" onPress={takePhoto} />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.counter}>Добавлено фото: {photos.length}</Text>
        <Button
          label="Далее"
          disabled={photos.length === 0}
          onPress={() => router.push('/request/describe')}
        />
      </View>
    </View>
  );
}

const TILE = 104;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  content: { padding: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.lg },
  hint: {
    fontSize: tokens.font.sizeSm,
    color: tokens.color.textMuted,
    lineHeight: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.md,
  },
  thumbWrap: {
    width: TILE,
    height: TILE,
    borderRadius: tokens.radius.md,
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
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { color: tokens.color.white, fontSize: 13, fontWeight: '700' },
  addTile: {
    width: TILE,
    height: TILE,
    borderRadius: tokens.radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: tokens.color.client,
    backgroundColor: tokens.color.clientSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  addPlus: { fontSize: 28, color: tokens.color.clientDeep },
  addText: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  footer: {
    padding: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
    gap: tokens.spacing.sm,
  },
  counter: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
});
