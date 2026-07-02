import { useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CLINICS, LOAD_COLOR, LOAD_LABEL, type Clinic } from '@/features/clinics/clinics';
import { useBackTo } from '@/hooks/useBackTo';
import { tokens } from '@/theme/tokens';

const webNoOutline: any = Platform.OS === 'web' ? { outlineStyle: 'none' } : null;
const DIST_FILTERS = [
  { label: 'До 2 км', value: 2 },
  { label: 'До 5 км', value: 5 },
  { label: 'Все', value: Infinity },
];

function openRoute(c: Clinic) {
  const url = `https://yandex.ru/maps/?text=${encodeURIComponent('стоматология ' + c.address + ' Казань')}`;
  Linking.openURL(url);
}

export default function MapScreen() {
  const goBack = useBackTo('/patient');
  const [maxDist, setMaxDist] = useState(Infinity);
  const [onlyParking, setOnlyParking] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>();

  const toggleFav = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const clinics = CLINICS.filter((c) => {
    if (c.distanceKm > maxDist) return false;
    if (onlyParking && !c.parking) return false;
    if (onlyFav && !favorites.includes(c.id)) return false;
    return true;
  }).sort((a, b) => a.distanceKm - b.distanceKm);

  const selectedClinic = CLINICS.find((c) => c.id === selected);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={12}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>
        <Text style={styles.title}>Клиники рядом</Text>
      </View>

      {/* Фильтры */}
      <View style={styles.filters}>
        {DIST_FILTERS.map((f) => {
          const active = f.value === maxDist;
          return (
            <Pressable key={f.label} onPress={() => setMaxDist(f.value)} style={[styles.chip, active && styles.chipActive, webNoOutline]}>
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{f.label}</Text>
            </Pressable>
          );
        })}
        <Pressable onPress={() => setOnlyParking((v) => !v)} style={[styles.chip, onlyParking && styles.chipActive, webNoOutline]}>
          <Text style={[styles.chipText, onlyParking && styles.chipTextActive]}>🅿️ Парковка</Text>
        </Pressable>
        <Pressable onPress={() => setOnlyFav((v) => !v)} style={[styles.chip, onlyFav && styles.chipActive, webNoOutline]}>
          <Text style={[styles.chipText, onlyFav && styles.chipTextActive]}>♥ Избранные</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Схематичная карта */}
        <View style={styles.map}>
          <View style={[styles.road, styles.roadH]} />
          <View style={[styles.road, styles.roadV]} />
          {/* Вы здесь */}
          <View style={[styles.pinWrap, { left: '50%', top: '50%' }]}>
            <View style={styles.youDot} />
          </View>
          {clinics.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setSelected(c.id)}
              style={[styles.pinWrap, { left: `${c.x * 100}%`, top: `${c.y * 100}%` }]}
            >
              <View style={[styles.pin, { backgroundColor: LOAD_COLOR[c.load] }, selected === c.id && styles.pinSelected]}>
                <Text style={styles.pinText}>🦷</Text>
              </View>
            </Pressable>
          ))}

          {selectedClinic && (
            <View style={styles.mapPopup}>
              <View style={{ flex: 1 }}>
                <Text style={styles.popupName} numberOfLines={1}>{selectedClinic.name}</Text>
                <Text style={styles.popupMeta}>{selectedClinic.distanceKm} км · {selectedClinic.etaMin} мин · {LOAD_LABEL[selectedClinic.load]}</Text>
              </View>
              <Pressable style={styles.popupBtn} onPress={() => openRoute(selectedClinic)}>
                <Text style={styles.popupBtnText}>Маршрут</Text>
              </Pressable>
            </View>
          )}
        </View>
        <Text style={styles.legend}>📍 синяя точка — вы · 🦷 клиники (цвет = загруженность)</Text>

        {/* Список */}
        {clinics.map((c) => {
          const fav = favorites.includes(c.id);
          return (
            <View key={c.id} style={styles.clinicCard}>
              <View style={styles.clinicHead}>
                <Text style={styles.clinicName}>{c.name}</Text>
                <Pressable onPress={() => toggleFav(c.id)} hitSlop={8}>
                  <Text style={[styles.heart, fav && styles.heartOn]}>{fav ? '♥' : '♡'}</Text>
                </Pressable>
              </View>
              <Text style={styles.clinicAddr}>{c.address} · {c.district} р-н</Text>
              <View style={styles.clinicMeta}>
                <Text style={styles.metaItem}>★ {c.rating}</Text>
                <Text style={styles.metaItem}>📍 {c.distanceKm} км · {c.etaMin} мин</Text>
                {c.parking && <Text style={styles.metaItem}>🅿️</Text>}
              </View>
              <View style={styles.clinicFoot}>
                <View style={styles.loadRow}>
                  <View style={[styles.loadDot, { backgroundColor: LOAD_COLOR[c.load] }]} />
                  <Text style={styles.loadText}>{LOAD_LABEL[c.load]}</Text>
                </View>
                <Pressable style={styles.routeBtn} onPress={() => openRoute(c)}>
                  <Text style={styles.routeBtnText}>Маршрут ›</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
        {clinics.length === 0 && <Text style={styles.empty}>Нет клиник по этим фильтрам.</Text>}
      </ScrollView>
    </View>
  );
}

const MAP_H = 240;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  header: { paddingHorizontal: tokens.spacing.lg, paddingTop: tokens.spacing.xxl, gap: tokens.spacing.sm },
  back: { fontSize: tokens.font.sizeMd, color: tokens.color.infoDeep, fontWeight: tokens.font.weightMedium },
  title: { fontSize: tokens.font.sizeXl, fontWeight: tokens.font.weightBold, color: tokens.color.text },

  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: tokens.spacing.sm, paddingHorizontal: tokens.spacing.lg, paddingVertical: tokens.spacing.md },
  chip: { height: 36, paddingHorizontal: tokens.spacing.md, borderRadius: tokens.radius.pill, backgroundColor: tokens.color.infoSoft, alignItems: 'center', justifyContent: 'center' },
  chipActive: { backgroundColor: tokens.color.info },
  chipText: { fontSize: tokens.font.sizeSm, color: tokens.color.infoDeep, fontWeight: tokens.font.weightMedium },
  chipTextActive: { color: tokens.color.ink },

  content: { paddingHorizontal: tokens.spacing.lg, paddingBottom: tokens.spacing.xxl, gap: tokens.spacing.md },

  map: { height: MAP_H, borderRadius: tokens.radius.lg, backgroundColor: tokens.color.infoSoft, overflow: 'hidden', position: 'relative' },
  road: { position: 'absolute', backgroundColor: '#D3E4F5' },
  roadH: { left: 0, right: 0, top: '46%', height: 14 },
  roadV: { top: 0, bottom: 0, left: '44%', width: 14 },
  pinWrap: { position: 'absolute', width: 34, height: 34, marginLeft: -17, marginTop: -17, alignItems: 'center', justifyContent: 'center' },
  youDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: tokens.color.infoDeep, borderWidth: 3, borderColor: '#fff' },
  pin: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  pinSelected: { transform: [{ scale: 1.25 }] },
  pinText: { fontSize: 14 },
  mapPopup: { position: 'absolute', left: tokens.spacing.sm, right: tokens.spacing.sm, bottom: tokens.spacing.sm, backgroundColor: tokens.color.background, borderRadius: tokens.radius.md, padding: tokens.spacing.sm, flexDirection: 'row', alignItems: 'center', gap: tokens.spacing.sm, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4 },
  popupName: { fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightBold, color: tokens.color.text },
  popupMeta: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  popupBtn: { backgroundColor: tokens.color.info, borderRadius: tokens.radius.pill, paddingHorizontal: tokens.spacing.md, paddingVertical: tokens.spacing.sm },
  popupBtnText: { color: tokens.color.ink, fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightMedium },
  legend: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, textAlign: 'center' },

  clinicCard: { backgroundColor: tokens.color.white, borderRadius: tokens.radius.md, padding: tokens.spacing.md, gap: tokens.spacing.xs, ...tokens.shadow.card },
  clinicHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  clinicName: { fontSize: tokens.font.sizeMd, fontWeight: tokens.font.weightBold, color: tokens.color.text, flex: 1 },
  heart: { fontSize: 22, color: tokens.color.textMuted },
  heartOn: { color: tokens.color.danger },
  clinicAddr: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted },
  clinicMeta: { flexDirection: 'row', gap: tokens.spacing.md, marginTop: 2 },
  metaItem: { fontSize: tokens.font.sizeSm, color: tokens.color.text },
  clinicFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: tokens.spacing.xs },
  loadRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  loadDot: { width: 8, height: 8, borderRadius: 4 },
  loadText: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted },
  routeBtn: { backgroundColor: tokens.color.infoSoft, borderRadius: tokens.radius.pill, paddingHorizontal: tokens.spacing.md, paddingVertical: tokens.spacing.sm },
  routeBtnText: { color: tokens.color.infoDeep, fontSize: tokens.font.sizeSm, fontWeight: tokens.font.weightMedium },
  empty: { fontSize: tokens.font.sizeSm, color: tokens.color.textMuted, textAlign: 'center', marginTop: tokens.spacing.lg },
});
