import { Heart, MapPin, Navigation, SquareParking } from 'lucide-react-native';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip, ScreenHeader } from '@/components/smiles/ui';
import { CLINICS, LOAD_COLOR, LOAD_LABEL, type Clinic } from '@/features/clinics/clinics';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

type DistFilter = 2 | 5 | 'all';

const GRID = [12.5, 25, 37.5, 50, 62.5, 75, 87.5];

function openRoute(c: Clinic) {
  const url = `https://yandex.ru/maps/?text=${encodeURIComponent('стоматология ' + c.address + ' Казань')}`;
  Linking.openURL(url);
}

export default function MapScreen() {
  const goBack = useBackTo('/patient');
  const [dist, setDist] = useState<DistFilter>('all');
  const [onlyParking, setOnlyParking] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(['o1']);
  const [selected, setSelected] = useState<string>();

  const toggleFav = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const clinics = CLINICS.filter((c) => {
    if (dist === 2 && c.distanceKm > 2) return false;
    if (dist === 5 && c.distanceKm > 5) return false;
    if (onlyParking && !c.parking) return false;
    if (onlyFav && !favorites.includes(c.id)) return false;
    return true;
  }).sort((a, b) => a.distanceKm - b.distanceKm);

  const selectedClinic = CLINICS.find((c) => c.id === selected);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenHeader title="Клиники рядом" onBack={goBack} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        <Chip label="До 2 км" active={dist === 2} onPress={() => setDist(2)} />
        <Chip label="До 5 км" active={dist === 5} onPress={() => setDist(5)} />
        <Chip label="Все" active={dist === 'all'} onPress={() => setDist('all')} />
        <Chip label="🅿️ Парковка" active={onlyParking} onPress={() => setOnlyParking((v) => !v)} />
        <Chip label="♥ Избранные" active={onlyFav} onPress={() => setOnlyFav((v) => !v)} />
      </ScrollView>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Карта */}
        <View style={styles.map}>
          {GRID.map((p) => (
            <View key={`v${p}`} style={[styles.gridV, { left: `${p}%` }]} />
          ))}
          {GRID.map((p) => (
            <View key={`h${p}`} style={[styles.gridH, { top: `${p}%` }]} />
          ))}

          {/* Вы здесь */}
          <View style={[styles.youHalo, { left: '46%', top: '52%' }]} />
          <View style={[styles.youDot, { left: '46%', top: '52%' }]} />

          {CLINICS.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setSelected(c.id)}
              style={[styles.markerWrap, { left: `${c.x * 100}%`, top: `${c.y * 100}%` }]}
            >
              <View style={[styles.marker, { backgroundColor: LOAD_COLOR[c.load] }]}>
                <MapPin size={16} color={tokens.color.white} fill={tokens.color.white} />
              </View>
            </Pressable>
          ))}

          {selectedClinic && (
            <View style={styles.popup}>
              <View style={styles.flex1}>
                <Text style={styles.popupName} numberOfLines={1}>
                  {selectedClinic.name}
                </Text>
                <Text style={styles.popupMeta}>
                  {selectedClinic.distanceKm} км · {selectedClinic.etaMin} мин ·{' '}
                  {LOAD_LABEL[selectedClinic.load]}
                </Text>
              </View>
              <Pressable style={styles.popupBtn} onPress={() => openRoute(selectedClinic)}>
                <Navigation size={16} color={tokens.color.white} />
                <Text style={styles.popupBtnText}>Маршрут</Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Легенда */}
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: tokens.color.success }]} />
            <Text style={styles.legendText}>свободно</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: tokens.color.warning }]} />
            <Text style={styles.legendText}>умеренно</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: tokens.color.danger }]} />
            <Text style={styles.legendText}>загружено</Text>
          </View>
        </View>

        {/* Список */}
        <View style={styles.list}>
          {clinics.map((c) => {
            const fav = favorites.includes(c.id);
            return (
              <View key={c.id} style={styles.clinicCard}>
                <View style={styles.clinicHead}>
                  <View style={styles.flex1}>
                    <Text style={styles.clinicName}>{c.name}</Text>
                    <Text style={styles.clinicAddr}>
                      {c.address} · {c.district}
                    </Text>
                  </View>
                  <Pressable onPress={() => toggleFav(c.id)} hitSlop={8}>
                    <Heart
                      size={24}
                      color={fav ? tokens.color.danger : tokens.color.textMuted}
                      fill={fav ? tokens.color.danger : 'transparent'}
                    />
                  </Pressable>
                </View>

                <View style={styles.clinicMeta}>
                  <Text style={styles.ratingText}>
                    <Text style={styles.star}>★ </Text>
                    {c.rating.toFixed(1)}
                  </Text>
                  <View style={styles.metaItem}>
                    <MapPin size={16} color={tokens.color.textMuted} />
                    <Text style={styles.metaText}>
                      {c.distanceKm} км · {c.etaMin} мин
                    </Text>
                  </View>
                  {c.parking && (
                    <View style={styles.metaItem}>
                      <SquareParking size={16} color={tokens.color.textMuted} />
                      <Text style={styles.metaText}>парковка</Text>
                    </View>
                  )}
                  <View style={styles.metaItem}>
                    <View style={[styles.loadDot, { backgroundColor: LOAD_COLOR[c.load] }]} />
                    <Text style={styles.metaText}>{LOAD_LABEL[c.load]}</Text>
                  </View>
                </View>

                <Pressable style={styles.routeLink} hitSlop={6} onPress={() => openRoute(c)}>
                  <Navigation size={16} color={tokens.color.info} />
                  <Text style={styles.routeLinkText}>Маршрут</Text>
                </Pressable>
              </View>
            );
          })}
          {clinics.length === 0 && (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Нет клиник по выбранным фильтрам.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MAP_H = 224;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  flex1: { flex: 1 },

  filters: { gap: 8, paddingHorizontal: 20, paddingBottom: 12, alignItems: 'flex-start' },

  content: { paddingBottom: 32 },

  map: {
    marginHorizontal: 20,
    height: MAP_H,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: '#dbe7f5',
    overflow: 'hidden',
    position: 'relative',
  },
  gridV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: '#c7d8ee' },
  gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#c7d8ee' },
  youHalo: {
    position: 'absolute',
    width: 40,
    height: 40,
    marginLeft: -20,
    marginTop: -20,
    borderRadius: 20,
    backgroundColor: 'rgba(59,130,246,0.2)',
  },
  youDot: {
    position: 'absolute',
    width: 16,
    height: 16,
    marginLeft: -8,
    marginTop: -8,
    borderRadius: 8,
    backgroundColor: tokens.color.info,
    borderWidth: 2,
    borderColor: tokens.color.white,
  },
  markerWrap: {
    position: 'absolute',
    marginLeft: -16,
    marginTop: -32,
  },
  marker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: tokens.color.white,
  },
  popup: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 20,
    backgroundColor: tokens.color.white,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  popupName: { fontSize: 15, fontFamily: fonts.extrabold, color: tokens.color.text },
  popupMeta: { marginTop: 2, fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  popupBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: tokens.color.info,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  popupBtnText: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.white },

  legend: {
    marginTop: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
    rowGap: 4,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, fontFamily: fonts.semibold, color: tokens.color.textMuted },

  list: { paddingHorizontal: 20, paddingTop: 16, gap: 12 },
  clinicCard: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
  },
  clinicHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  clinicName: { fontSize: 16, fontFamily: fonts.extrabold, color: tokens.color.text },
  clinicAddr: { marginTop: 2, fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  clinicMeta: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 12,
    rowGap: 4,
  },
  ratingText: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text },
  star: { color: '#FBBF24' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
  loadDot: { width: 10, height: 10, borderRadius: 5 },

  routeLink: { marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 4 },
  routeLinkText: { fontSize: 14, fontFamily: fonts.extrabold, color: tokens.color.info },

  empty: {
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: tokens.color.border,
    backgroundColor: 'rgba(241,245,251,0.5)',
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: { fontSize: 14, fontFamily: fonts.semibold, color: tokens.color.textMuted },
});
