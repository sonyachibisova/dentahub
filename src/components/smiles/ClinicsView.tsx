import { useRouter } from 'expo-router';
import {
  CalendarPlus,
  ChevronLeft,
  Clock,
  Heart,
  List,
  Map as MapIcon,
  Navigation,
  Search,
  SquareParking,
  Star,
} from 'lucide-react-native';
import { useState } from 'react';
import {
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
import { FRONT_CLINICS, STATUS_LABEL, type FrontClinic } from '@/features/front/clinics';
import { front } from '@/theme/front';

const f = front.color;

const STATUS_COLOR = { free: f.green, mid: f.amber, busy: f.danger } as const;

/**
 * Общий экран списка клиник для макетов «smiles-clinics» и «smiles-emergency-doctors».
 * withSlots=true добавляет свободные слоты и кнопку записи (emergency-doctors).
 */
export function ClinicsView({
  title,
  withSlots = false,
  showPatientTabs = false,
}: {
  title: string;
  withSlots?: boolean;
  showPatientTabs?: boolean;
}) {
  const router = useRouter();
  const [view, setView] = useState<'list' | 'map'>('list');

  return (
    <View style={styles.app}>
      <SafeAreaView edges={['top']} style={styles.appInner}>
        <BrandLogo align="left" />
        {/* header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.back, pressed && styles.pressedBg]}
            accessibilityLabel="Назад"
          >
            <ChevronLeft size={20} color={f.softText} strokeWidth={2} />
          </Pressable>
          <Text style={styles.title}>{title}</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* search */}
          <View style={styles.search}>
            <Search size={18} color={f.muted} strokeWidth={2} />
            <TextInput
              placeholder="Поиск клиники или врача"
              placeholderTextColor={f.muted}
              style={styles.searchInput}
            />
          </View>

          {/* segmented */}
          <View style={styles.seg}>
            <Pressable
              onPress={() => setView('list')}
              style={[styles.segBtn, view === 'list' && styles.segBtnOn]}
            >
              <List
                size={16}
                color={view === 'list' ? f.ink : f.softText}
                strokeWidth={2}
              />
              <Text style={[styles.segText, view === 'list' && styles.segTextOn]}>
                Список
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setView('map')}
              style={[styles.segBtn, view === 'map' && styles.segBtnOn]}
            >
              <MapIcon
                size={16}
                color={view === 'map' ? f.ink : f.softText}
                strokeWidth={2}
              />
              <Text style={[styles.segText, view === 'map' && styles.segTextOn]}>
                Карта
              </Text>
            </Pressable>
          </View>

          {/* chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            <Chip label="Все" active />
            <Chip label="Свободно" dot />
            <Chip label="Парковка" icon={<SquareParking size={14} color={f.softText} strokeWidth={2} />} />
            <Chip label="Избранные" icon={<Heart size={14} color={f.softText} strokeWidth={2} />} />
          </ScrollView>

          {view === 'map' ? (
            <MapView />
          ) : (
            <View style={styles.list}>
              {FRONT_CLINICS.map((c) => (
                <ClinicCard
                  key={c.id}
                  clinic={c}
                  withSlots={withSlots}
                  onOpen={() => router.push('/clinic')}
                  onBook={() => router.push('/schedule')}
                />
              ))}
            </View>
          )}
        </ScrollView>

        {showPatientTabs && (
          <SafeAreaView edges={['bottom']} style={styles.tabSafe}>
            <PatientTabBar active="clinics" />
          </SafeAreaView>
        )}
      </SafeAreaView>
    </View>
  );
}

function Chip({
  label,
  active = false,
  dot = false,
  icon,
}: {
  label: string;
  active?: boolean;
  dot?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <View style={[styles.chip, active && styles.chipActive]}>
      {dot && <View style={styles.cdot} />}
      {icon}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </View>
  );
}

function ClinicCard({
  clinic,
  withSlots,
  onOpen,
  onBook,
}: {
  clinic: FrontClinic;
  withSlots: boolean;
  onOpen: () => void;
  onBook: () => void;
}) {
  const [fav, setFav] = useState(clinic.fav);
  const [slot, setSlot] = useState(clinic.slots[0]);

  return (
    <Pressable onPress={onOpen} style={styles.clinic}>
      <Pressable
        onPress={() => setFav((v) => !v)}
        hitSlop={8}
        style={styles.fav}
        accessibilityLabel="В избранное"
      >
        <Heart
          size={20}
          color={fav ? f.danger : '#d7dce4'}
          fill={fav ? f.danger : 'transparent'}
          strokeWidth={2}
        />
      </Pressable>

      <Text style={styles.clinicName}>{clinic.name}</Text>
      <Text style={styles.clinicAddr}>{clinic.addr}</Text>

      <View style={styles.meta}>
        <View style={styles.rate}>
          <Star size={14} color={f.star} fill={f.star} strokeWidth={2} />
          <Text style={styles.rateText}>{clinic.rating}</Text>
        </View>
        <View style={styles.cell}>
          <Clock size={14} color={f.softText} strokeWidth={2} />
          <Text style={styles.cellText}>{clinic.eta}</Text>
        </View>
        {clinic.parking && (
          <View style={styles.cell}>
            <SquareParking size={14} color={f.softText} strokeWidth={2} />
            <Text style={styles.cellText}>парковка</Text>
          </View>
        )}
        <View style={styles.status}>
          <View style={[styles.statusDot, { backgroundColor: STATUS_COLOR[clinic.status] }]} />
          <Text style={[styles.statusText, { color: STATUS_COLOR[clinic.status] }]}>
            {STATUS_LABEL[clinic.status]}
          </Text>
        </View>
      </View>

      <View style={styles.route}>
        <Navigation size={16} color={f.blue} strokeWidth={2} />
        <Text style={styles.routeText}>Маршрут</Text>
      </View>

      {withSlots && (
        <View style={styles.slotwrap}>
          <View style={styles.sfree}>
            <Clock size={14} color={f.green} strokeWidth={2} />
            <Text style={styles.sfreeText}>Свободно сегодня</Text>
          </View>
          <View style={styles.slots}>
            {clinic.slots.map((s) => {
              const on = s === slot;
              return (
                <Pressable
                  key={s}
                  onPress={() => setSlot(s)}
                  style={[styles.slot, on && styles.slotOn]}
                >
                  <Text style={[styles.slotText, on && styles.slotTextOn]}>{s}</Text>
                </Pressable>
              );
            })}
            <View style={[styles.slot, styles.slotMore]}>
              <Text style={styles.slotMoreText}>ещё →</Text>
            </View>
          </View>
          <Pressable
            onPress={onBook}
            style={({ pressed }) => [styles.bookBtn, pressed && styles.pressed]}
          >
            <CalendarPlus size={17} color={f.white} strokeWidth={2} />
            <Text style={styles.bookText}>Записаться на {slot}</Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

function MapView() {
  return (
    <View style={styles.mapwrap}>
      <View style={styles.map}>
        <Pin color={f.green} left="28%" top="30%" />
        <Pin color={f.amber} left="62%" top="22%" />
        <Pin color={f.danger} left="48%" top="56%" />
        <Pin color={f.green} left="80%" top="46%" />
        <Pin color={f.amber} left="20%" top="66%" />
        <View style={[styles.me, { left: '44%', top: '52%' }]} />
      </View>
      <View style={styles.legend}>
        <Legend color={f.green} label="свободно" />
        <Legend color={f.amber} label="умеренно" />
        <Legend color={f.danger} label="загружено" />
      </View>
    </View>
  );
}

function Pin({ color, left, top }: { color: string; left: string; top: string }) {
  return (
    <View
      style={[styles.pin, { backgroundColor: color, left: left as any, top: top as any }]}
    />
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.ldot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },
  tabSafe: { backgroundColor: f.card },

  header: {
    paddingHorizontal: 22,
    paddingTop: 6,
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

  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 24 },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: f.field,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: f.ink,
    padding: 0,
    fontFamily: front.font.regular,
  },

  seg: {
    flexDirection: 'row',
    backgroundColor: f.seg,
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
  },
  segBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 11,
  },
  segBtnOn: {
    backgroundColor: f.white,
    shadowColor: f.ink,
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  segText: { fontSize: 13.5, fontFamily: front.font.medium, color: f.softText },
  segTextOn: { color: f.ink },

  chips: { gap: 8, paddingRight: 4, paddingBottom: 14 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    height: 34,
  },
  chipActive: { backgroundColor: f.ink, borderColor: f.ink },
  chipText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  chipTextActive: { color: f.white, fontFamily: front.font.medium },
  cdot: { width: 8, height: 8, borderRadius: 4, backgroundColor: f.green },

  list: { gap: 12 },
  clinic: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 20,
    padding: 16,
  },
  fav: { position: 'absolute', right: 14, top: 14, zIndex: 2 },
  clinicName: {
    fontSize: 16,
    fontFamily: front.font.semibold,
    color: f.ink,
    paddingRight: 32,
  },
  clinicAddr: { fontSize: 12, color: f.muted, marginTop: 3, fontFamily: front.font.regular },

  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    marginTop: 11,
  },
  rate: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rateText: { fontSize: 12.5, fontFamily: front.font.semibold, color: f.ink },
  cell: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cellText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  status: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12.5, fontFamily: front.font.medium },

  route: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  routeText: { color: f.blue, fontSize: 13, fontFamily: front.font.semibold },

  slotwrap: {
    marginTop: 13,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: f.line,
  },
  sfree: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 9 },
  sfreeText: { fontSize: 12, color: f.green, fontFamily: front.font.medium },
  slots: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  slot: {
    borderWidth: 1,
    borderColor: f.slotBorder,
    backgroundColor: f.white,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  slotOn: { backgroundColor: f.blue, borderColor: f.blue },
  slotText: { fontSize: 13, fontFamily: front.font.semibold, color: f.ink },
  slotTextOn: { color: f.white },
  slotMore: { borderColor: f.line },
  slotMoreText: { fontSize: 13, fontFamily: front.font.medium, color: f.blue },

  bookBtn: {
    backgroundColor: f.blue,
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.24,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  bookText: { fontSize: 14, fontFamily: front.font.semibold, color: f.white },

  mapwrap: { marginBottom: 8 },
  map: {
    height: 230,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: f.mapBg,
  },
  pin: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderTopLeftRadius: 11,
    borderTopRightRadius: 11,
    borderBottomRightRadius: 11,
    borderBottomLeftRadius: 0,
    transform: [{ rotate: '-45deg' }],
  },
  me: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: f.blue,
    borderWidth: 7,
    borderColor: 'rgba(29,100,232,0.2)',
  },
  legend: { flexDirection: 'row', gap: 16, marginTop: 10, marginHorizontal: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  ldot: { width: 9, height: 9, borderRadius: 4.5 },
  legendText: { fontSize: 12, color: f.muted, fontFamily: front.font.regular },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },
});
