import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Award,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MoveHorizontal,
  Plus,
  Stethoscope,
  User,
  X,
} from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { DoctorTabBar } from '@/components/smiles/DoctorTabBar';
import { PatientTabBar } from '@/components/smiles/PatientTabBar';
import { front } from '@/theme/front';

const f = front.color;

const DAYS = [
  { wd: 'Вт', d: 8, dot: true },
  { wd: 'Ср', d: 9, dot: true },
  { wd: 'Чт', d: 10, dot: false },
  { wd: 'Пт', d: 11, dot: true },
  { wd: 'Сб', d: 12, dot: false },
  { wd: 'Вс', d: 13, dot: false },
  { wd: 'Пн', d: 14, dot: true },
];

type Appt = {
  id: string;
  time: string;
  dur: string;
  name: string;
  patient: string;
  manual: boolean;
  price?: string;
};

const INITIAL_APPTS: Appt[] = [
  {
    id: 'a1',
    time: '14:30',
    dur: '60 мин',
    name: 'Лечение кариеса',
    patient: 'Пациент №1842',
    manual: false,
    price: '6 500 ₽',
  },
  {
    id: 'a2',
    time: '16:00',
    dur: '45 мин',
    name: 'Профессиональная гигиена',
    patient: 'Пациент №1903',
    manual: true,
  },
];

const HOURS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

type WeekEvent = { time: string; label: string; top: number; height: number; soft?: boolean };
const WEEK: WeekEvent[][] = [
  [
    { time: '14:30', label: 'Кариес', top: 214, height: 39 },
    { time: '16:00', label: 'Гигиена', top: 273, height: 29, soft: true },
  ],
  [{ time: '10:15', label: 'Осмотр', top: 49, height: 19 }],
  [{ time: '11:45', label: 'Имплант', top: 107, height: 58, soft: true }],
  [],
  [],
  [],
  [{ time: '13:00', label: 'Пломба', top: 156, height: 39 }],
];

const SERVICES = [
  'Лечение кариеса',
  'Профессиональная гигиена',
  'Консультация',
  'Имплантация',
  'Удаление',
];
const PATIENTS = ['Пациент №1842', 'Пациент №1903', 'Пациент №1876', 'Новый пациент…'];
const DURATIONS = ['30 мин', '45 мин', '60 мин', '90 мин'];

// сетка недели: час = 39px, старт в 09:00
const HOUR = 39;
const START = 9;
const GRID_H = 351;
// получасовые слоты 09:00–17:00 (последний старт — 17:00, чтобы 60 мин влезали)
const SLOT_INDICES = Array.from({ length: 17 }, (_, i) => i);

function pad(n: number) {
  return String(n).padStart(2, '0');
}
function fmt(h: number, m: number) {
  return `${pad(h)}:${pad(m)}`;
}

// список времени 09:00–18:00 с шагом 30 мин
const TIME_OPTIONS: string[] = [];
for (let h = 9; h <= 18; h++) {
  for (const m of [0, 30]) TIME_OPTIONS.push(fmt(h, m));
}

// мини-календарь: июль 2025, 1-е — вторник (одна пустая ячейка «Пн 30»)
const CAL_LEAD = 1;
const CAL_TOTAL = 31;
const CAL_BUSY = new Set([8, 11, 13]);

let draftCounter = 0;

/** Расписание — перенос макета «фронт/smiles-schedule.html» 1-в-1 (День / Неделя + механика добавления). */
export default function ScheduleScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role?: string }>();
  const isDoctor = role === 'doctor';
  const [mode, setMode] = useState<'day' | 'week'>('day');
  const [activeDay, setActiveDay] = useState(0);
  const [appts, setAppts] = useState<Appt[]>(INITIAL_APPTS);

  // ==== квик-попап в недельной сетке ====
  const [draft, setDraft] = useState<{ col: number; top: number; time: string } | null>(null);
  const [popWhen, setPopWhen] = useState('');

  // ==== bottom-sheet «Новая запись» ====
  const [sheetMounted, setSheetMounted] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;
  const [service, setService] = useState(0);
  const [patient, setPatient] = useState(0);
  const [selDay, setSelDay] = useState(9);
  const [time, setTime] = useState('14:30');
  const [duration, setDuration] = useState(2); // индекс в DURATIONS (60 мин)
  const [openField, setOpenField] = useState<'service' | 'patient' | 'time' | null>(null);

  useEffect(() => {
    if (sheetMounted) {
      Animated.timing(anim, {
        toValue: 1,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [sheetMounted, anim]);

  function openSheet() {
    setOpenField(null);
    setSheetMounted(true);
  }
  function closeSheet() {
    Animated.timing(anim, {
      toValue: 0,
      duration: 240,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setSheetMounted(false);
    });
  }

  function saveAppt() {
    setAppts((prev) => [
      ...prev,
      {
        id: `m${(draftCounter += 1)}`,
        time,
        dur: DURATIONS[duration],
        name: SERVICES[service],
        patient: PATIENTS[patient],
        manual: true,
      },
    ]);
    clearDraft();
    closeSheet();
  }

  function clearDraft() {
    setDraft(null);
  }

  // тап по свободному получасовому слоту недельной сетки
  function onGridSlot(col: number, slotIndex: number) {
    const top = slotIndex * (HOUR / 2);
    const mins = START * 60 + slotIndex * 30;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const h2 = Math.floor((mins + 60) / 60);
    const m2 = (mins + 60) % 60;
    const day = DAYS[col];
    setDraft({ col, top, time: fmt(h, m) });
    setPopWhen(`${day.wd}, ${day.d} июля · ${fmt(h, m)}–${fmt(h2, m2)}`);
    // предзаполнить лист
    setTime(fmt(h, m));
    setSelDay(day.d);
  }

  function popNext() {
    openSheet();
  }

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [520, 0] });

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
          <Text style={styles.title}>Расписание</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* seg */}
          <View style={styles.seg}>
            <Pressable
              onPress={() => setMode('day')}
              style={[styles.segBtn, mode === 'day' && styles.segBtnOn]}
            >
              <Text style={[styles.segText, mode === 'day' && styles.segTextOn]}>День</Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('week')}
              style={[styles.segBtn, mode === 'week' && styles.segBtnOn]}
            >
              <Text style={[styles.segText, mode === 'week' && styles.segTextOn]}>Неделя</Text>
            </Pressable>
          </View>

          {mode === 'day' ? (
            <>
              {/* date strip */}
              <View style={styles.strip}>
                {DAYS.map((d, i) => {
                  const on = i === activeDay;
                  return (
                    <Pressable
                      key={d.d}
                      onPress={() => setActiveDay(i)}
                      style={[styles.stripD, on && styles.stripDOn]}
                    >
                      <Text style={[styles.stripWd, on && styles.stripOnText]}>{d.wd}</Text>
                      <Text style={[styles.stripNum, on && styles.stripOnText]}>{d.d}</Text>
                      <View
                        style={[
                          styles.pipe,
                          on && styles.pipeOn,
                          !d.dot && styles.pipeHidden,
                        ]}
                      />
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.grp}>Вторник, 8 июля</Text>

              {appts.map((a) => (
                <View key={a.id} style={styles.appt}>
                  <View style={[styles.apptBar, a.manual && styles.apptBarMan]} />
                  <View style={styles.tcol}>
                    <Text style={styles.tcolTime}>{a.time}</Text>
                    <Text style={styles.tcolDur}>{a.dur}</Text>
                  </View>
                  <View style={styles.apptBody}>
                    <Pressable
                      onPress={() => setAppts((p) => p.filter((x) => x.id !== a.id))}
                      hitSlop={8}
                      style={styles.del}
                      accessibilityLabel="Удалить"
                    >
                      <X size={17} color="#d7dce4" strokeWidth={2} />
                    </Pressable>
                    <Text style={styles.apptName}>{a.name}</Text>
                    <Text style={styles.apptPt}>{a.patient}</Text>
                    {a.manual ? (
                      <View style={[styles.pill, styles.pillMan]}>
                        <Text style={styles.pillManText}>добавлено вручную</Text>
                      </View>
                    ) : (
                      <View style={styles.pill}>
                        <Award size={13} color={f.blue} strokeWidth={2} />
                        <Text style={styles.pillText}>из заявки · {a.price}</Text>
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </>
          ) : (
            <View>
              <Text style={styles.hint}>
                Нажмите на свободный слот, чтобы создать запись на это время.
              </Text>

              {/* week grid header */}
              <View style={styles.ghead}>
                <View style={styles.axisCol} />
                {DAYS.map((d, i) => (
                  <View key={d.d} style={styles.dh}>
                    <Text style={styles.dhWd}>{d.wd}</Text>
                    {i === 1 ? (
                      <View style={styles.dhOn}>
                        <Text style={styles.dhNumOn}>{d.d}</Text>
                      </View>
                    ) : (
                      <Text style={styles.dhNum}>{d.d}</Text>
                    )}
                  </View>
                ))}
              </View>

              {/* week grid body */}
              <View style={styles.gbody}>
                <View style={styles.axis}>
                  {HOURS.map((h, i) => (
                    <Text key={h} style={[styles.axisT, { top: i * 39 - 5 }]}>
                      {h}
                    </Text>
                  ))}
                </View>
                {WEEK.map((events, i) => (
                  <View key={i} style={styles.daycol}>
                    {HOURS.map((_, hi) => (
                      <View key={hi} style={[styles.hourLine, { top: hi * 39 }]} pointerEvents="none" />
                    ))}
                    {/* тап-зоны по получасовым слотам */}
                    {SLOT_INDICES.map((slotIndex) => {
                      const top = slotIndex * (HOUR / 2);
                      const occupied = events.some(
                        (ev) => top < ev.top + ev.height && top + HOUR / 2 > ev.top
                      );
                      if (occupied) return null;
                      return (
                        <Pressable
                          key={slotIndex}
                          style={[styles.slotCell, { top, height: HOUR / 2 }]}
                          onPress={() => onGridSlot(i, slotIndex)}
                        />
                      );
                    })}
                    {events.map((e) => (
                      <View
                        key={e.time}
                        style={[
                          styles.ev,
                          e.soft && styles.evSoft,
                          { top: e.top, height: e.height },
                        ]}
                        pointerEvents="none"
                      >
                        <Text style={[styles.evTime, e.soft && styles.evSoftText]}>
                          {e.time}
                        </Text>
                        <Text
                          numberOfLines={1}
                          style={[styles.evLabel, e.soft && styles.evSoftText]}
                        >
                          {e.label}
                        </Text>
                      </View>
                    ))}
                    {draft?.col === i ? (
                      <View
                        style={[styles.evDraft, { top: draft.top, height: HOUR }]}
                        pointerEvents="none"
                      >
                        <Plus size={14} color={f.blue} strokeWidth={2} />
                        <Text style={styles.evDraftTime}>{draft.time}</Text>
                      </View>
                    ) : null}
                  </View>
                ))}

                {/* quick-add popover */}
                {draft ? (
                  <View style={styles.qpop}>
                    <Text style={styles.qpopTitle}>Новая запись</Text>
                    <Text style={styles.qpopWhen}>{popWhen}</Text>
                    <View style={styles.qf}>
                      <Stethoscope size={16} color={f.blue} strokeWidth={2} />
                      <Text style={styles.qfText}>Выбрать услугу</Text>
                    </View>
                    <View style={styles.qf}>
                      <User size={16} color={f.softText} strokeWidth={2} />
                      <Text style={styles.qfText}>Пациент</Text>
                    </View>
                    <View style={styles.qrow}>
                      <Pressable style={[styles.qbtn, styles.qCancel]} onPress={clearDraft}>
                        <Text style={styles.qCancelText}>Отмена</Text>
                      </Pressable>
                      <Pressable style={[styles.qbtn, styles.qNext]} onPress={popNext}>
                        <Text style={styles.qNextText}>Далее</Text>
                        <ChevronRight size={14} color={f.white} strokeWidth={2} />
                      </Pressable>
                    </View>
                  </View>
                ) : null}
              </View>

              <View style={styles.weeknote}>
                <MoveHorizontal size={13} color={f.muted} strokeWidth={2} />
                <Text style={styles.weeknoteText}>листается по дням и часам</Text>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.addwrap}>
          <Pressable
            onPress={openSheet}
            style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
          >
            <Plus size={18} color={f.white} strokeWidth={2} />
            <Text style={styles.addText}>Добавить запись</Text>
          </Pressable>
        </View>

        <SafeAreaView edges={['bottom']}>
          {isDoctor ? (
            <DoctorTabBar active="calendar" />
          ) : (
            <PatientTabBar active="schedule" />
          )}
        </SafeAreaView>
      </SafeAreaView>

      {/* ===== ADD SHEET ===== */}
      <Modal
        visible={sheetMounted}
        transparent
        animationType="none"
        onRequestClose={closeSheet}
      >
        <Animated.View style={[styles.scrim, { opacity: anim }]}>
          <Pressable style={styles.scrimTap} onPress={closeSheet} />
        </Animated.View>
        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.handle} />
          <View style={styles.sheetH}>
            <Text style={styles.sheetTitle}>Новая запись</Text>
            <Pressable style={styles.sheetX} onPress={closeSheet} accessibilityLabel="Закрыть">
              <X size={16} color={f.softText} strokeWidth={2} />
            </Pressable>
          </View>
          <ScrollView
            style={styles.sheetScroll}
            contentContainerStyle={styles.sheetBody}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Услуга */}
            <Text style={[styles.flabel, styles.flabelFirst]}>Услуга</Text>
            <DropField
              value={SERVICES[service]}
              open={openField === 'service'}
              onToggle={() => setOpenField(openField === 'service' ? null : 'service')}
            />
            {openField === 'service' ? (
              <OptionList
                options={SERVICES}
                selected={service}
                onSelect={(i) => {
                  setService(i);
                  setOpenField(null);
                }}
              />
            ) : null}

            {/* Пациент */}
            <Text style={styles.flabel}>Пациент</Text>
            <DropField
              value={PATIENTS[patient]}
              open={openField === 'patient'}
              onToggle={() => setOpenField(openField === 'patient' ? null : 'patient')}
            />
            {openField === 'patient' ? (
              <OptionList
                options={PATIENTS}
                selected={patient}
                onSelect={(i) => {
                  setPatient(i);
                  setOpenField(null);
                }}
              />
            ) : null}

            {/* Дата — мини-календарь */}
            <Text style={styles.flabel}>Дата</Text>
            <MiniCalendar selDay={selDay} onSelect={setSelDay} />

            {/* Время начала */}
            <Text style={styles.flabel}>Время начала</Text>
            <Pressable
              style={[styles.timeField, openField === 'time' && styles.timeFieldOpen]}
              onPress={() => setOpenField(openField === 'time' ? null : 'time')}
            >
              <Clock size={18} color={f.blue} strokeWidth={2} />
              <Text style={styles.timeVal}>{time}</Text>
              <ChevronDown
                size={16}
                color="#c2c9d4"
                strokeWidth={2}
                style={openField === 'time' ? styles.chevUp : undefined}
              />
            </Pressable>
            {openField === 'time' ? (
              <View style={styles.timeDD}>
                <ScrollView style={styles.timeDDScroll} nestedScrollEnabled>
                  {TIME_OPTIONS.map((t) => {
                    const on = t === time;
                    return (
                      <Pressable
                        key={t}
                        style={styles.to}
                        onPress={() => {
                          setTime(t);
                          setOpenField(null);
                        }}
                      >
                        <Text style={[styles.toText, on && styles.toTextOn]}>{t}</Text>
                        {on ? <Check size={16} color={f.blue} strokeWidth={2} /> : null}
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>
            ) : null}

            {/* Длительность */}
            <Text style={styles.flabel}>Длительность</Text>
            <View style={styles.durs}>
              {DURATIONS.map((d, i) => {
                const on = i === duration;
                return (
                  <Pressable
                    key={d}
                    style={[styles.dur, on && styles.durOn]}
                    onPress={() => setDuration(i)}
                  >
                    <Text style={[styles.durText, on && styles.durTextOn]}>{d}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={styles.sheetSave} onPress={saveAppt}>
              <Text style={styles.sheetSaveText}>Сохранить запись</Text>
            </Pressable>
          </ScrollView>
        </Animated.View>
      </Modal>
    </View>
  );
}

/* ===== вспомогательные компоненты ===== */

function DropField({
  value,
  open,
  onToggle,
}: {
  value: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable style={[styles.fsel, open && styles.fselOpen]} onPress={onToggle}>
      <Text style={styles.fselText}>{value}</Text>
      <ChevronDown size={16} color={f.muted} strokeWidth={2} style={open ? styles.chevUp : undefined} />
    </Pressable>
  );
}

function OptionList({
  options,
  selected,
  onSelect,
}: {
  options: string[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  return (
    <View style={styles.timeDD}>
      {options.map((o, i) => {
        const on = i === selected;
        return (
          <Pressable key={o} style={styles.to} onPress={() => onSelect(i)}>
            <Text style={[styles.toText, on && styles.toTextOn]}>{o}</Text>
            {on ? <Check size={16} color={f.blue} strokeWidth={2} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

function MiniCalendar({ selDay, onSelect }: { selDay: number; onSelect: (d: number) => void }) {
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < CAL_LEAD; i++) {
    cells.push(
      <View key={`mut${i}`} style={styles.calDay}>
        <Text style={styles.calMut}>30</Text>
      </View>
    );
  }
  for (let d = 1; d <= CAL_TOTAL; d++) {
    const sel = d === selDay;
    const busy = CAL_BUSY.has(d);
    cells.push(
      <Pressable key={d} style={styles.calDay} onPress={() => onSelect(d)}>
        <View style={[styles.calIn, sel && styles.calInSel]}>
          <Text style={[styles.calNum, sel && styles.calNumSel]}>{d}</Text>
        </View>
        {busy ? <View style={[styles.calDot, sel && styles.calDotSel]} /> : <View style={styles.calDotEmpty} />}
      </Pressable>
    );
  }
  return (
    <View style={styles.cal}>
      <View style={styles.calH}>
        <Pressable style={styles.calNav}>
          <ChevronLeft size={15} color={f.softText} strokeWidth={2} />
        </Pressable>
        <Text style={styles.calMonth}>Июль 2025</Text>
        <Pressable style={styles.calNav}>
          <ChevronRight size={15} color={f.softText} strokeWidth={2} />
        </Pressable>
      </View>
      <View style={styles.calWd}>
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((w) => (
          <Text key={w} style={styles.calWdText}>
            {w}
          </Text>
        ))}
      </View>
      <View style={styles.calGrid}>{cells}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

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

  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 20 },

  seg: {
    flexDirection: 'row',
    backgroundColor: f.seg,
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
  },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 11, alignItems: 'center' },
  segBtnOn: { backgroundColor: f.blue },
  segText: { fontSize: 13.5, fontFamily: front.font.medium, color: f.softText },
  segTextOn: { color: f.white },

  hint: { fontSize: 11.5, color: f.muted, marginBottom: 14, lineHeight: 16 },

  // date strip
  strip: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  stripD: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 9,
    alignItems: 'center',
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
  },
  stripDOn: { backgroundColor: f.blue, borderColor: f.blue },
  stripWd: { fontSize: 10.5, color: f.muted, fontFamily: front.font.regular },
  stripNum: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink, marginTop: 2 },
  stripOnText: { color: f.white },
  pipe: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: f.blue, marginTop: 4 },
  pipeOn: { backgroundColor: f.white },
  pipeHidden: { opacity: 0 },

  grp: { fontSize: 13, fontFamily: front.font.semibold, color: f.ink, marginHorizontal: 2, marginBottom: 10, marginTop: 4 },

  // appointment card
  appt: {
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 18,
    paddingVertical: 14,
    paddingRight: 14,
    paddingLeft: 18,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 14,
    overflow: 'hidden',
  },
  apptBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 5, backgroundColor: f.blue },
  apptBarMan: { backgroundColor: f.tabIdle },
  tcol: { width: 48 },
  tcolTime: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  tcolDur: { fontSize: 10.5, color: f.muted, fontFamily: front.font.regular },
  apptBody: { flex: 1, minWidth: 0 },
  del: { position: 'absolute', right: 0, top: 0 },
  apptName: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink, paddingRight: 22 },
  apptPt: { fontSize: 11.5, color: f.muted, marginTop: 2, fontFamily: front.font.regular },
  pill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: f.blueSoft,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 3,
    marginTop: 9,
  },
  pillText: { fontSize: 11, color: f.blue, fontFamily: front.font.medium },
  pillMan: { backgroundColor: f.field },
  pillManText: { fontSize: 11, color: f.muted, fontFamily: front.font.medium },

  // week grid
  ghead: { flexDirection: 'row', gap: 3, marginBottom: 6 },
  axisCol: { width: 30 },
  dh: { flex: 1, alignItems: 'center' },
  dhWd: { fontSize: 10, color: f.muted, fontFamily: front.font.regular },
  dhNum: { fontSize: 12.5, color: f.ink, fontFamily: front.font.semibold, marginTop: 1 },
  dhOn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: f.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  dhNumOn: { fontSize: 12.5, color: f.white, fontFamily: front.font.semibold },

  gbody: { flexDirection: 'row', gap: 3 },
  axis: { width: 30, height: GRID_H },
  axisT: { position: 'absolute', right: 4, fontSize: 9.5, color: f.muted, fontFamily: front.font.regular },
  daycol: {
    flex: 1,
    height: GRID_H,
    backgroundColor: '#f6f8fb',
    borderRadius: 8,
    overflow: 'hidden',
  },
  hourLine: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: '#edf0f5' },
  slotCell: { position: 'absolute', left: 0, right: 0 },
  ev: {
    position: 'absolute',
    left: 2,
    right: 2,
    borderRadius: 7,
    backgroundColor: f.blue,
    paddingHorizontal: 4,
    paddingVertical: 3,
    overflow: 'hidden',
  },
  evSoft: { backgroundColor: f.blueSoft },
  evTime: { fontSize: 9, fontFamily: front.font.semibold, color: f.white },
  evLabel: { fontSize: 8.5, color: f.white, fontFamily: front.font.regular, lineHeight: 10 },
  evSoftText: { color: f.blue },
  evDraft: {
    position: 'absolute',
    left: 2,
    right: 2,
    borderRadius: 7,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: f.blue,
    backgroundColor: 'rgba(29,100,232,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  evDraftTime: { fontSize: 9, fontFamily: front.font.semibold, color: f.blue },

  // quick-add popover
  qpop: {
    position: 'absolute',
    left: 22,
    right: 22,
    top: 120,
    backgroundColor: f.white,
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 16,
    padding: 14,
    shadowColor: f.ink,
    shadowOpacity: 0.2,
    shadowRadius: 36,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
  qpopTitle: { fontSize: 14, fontFamily: front.font.semibold, color: f.ink },
  qpopWhen: { fontSize: 11.5, color: f.muted, marginTop: 2, fontFamily: front.font.regular },
  qf: {
    borderWidth: 1,
    borderColor: f.line,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 9,
  },
  qfText: { fontSize: 12.5, color: f.muted, fontFamily: front.font.regular },
  qrow: { flexDirection: 'row', gap: 9, marginTop: 13 },
  qbtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  qCancel: { borderWidth: 1, borderColor: f.line, backgroundColor: f.white },
  qCancelText: { fontSize: 13, color: f.softText, fontFamily: front.font.medium },
  qNext: { backgroundColor: f.blue },
  qNextText: { fontSize: 13, color: f.white, fontFamily: front.font.semibold },

  weeknote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 10,
  },
  weeknoteText: { fontSize: 10, color: f.muted, fontFamily: front.font.regular },

  // sticky add
  addwrap: {
    backgroundColor: f.card,
    borderTopWidth: 1,
    borderTopColor: f.line,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
    marginTop: 16,
  },
  addBtn: {
    backgroundColor: f.blue,
    borderRadius: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: f.blue,
    shadowOpacity: 0.28,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  addText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },

  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  pressedBg: { opacity: 0.7 },

  // ===== bottom sheet =====
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(17,24,39,0.35)' },
  scrimTap: { flex: 1 },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    backgroundColor: f.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '92%',
    shadowColor: f.ink,
    shadowOpacity: 0.15,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: -10 },
    elevation: 20,
  },
  handle: { width: 38, height: 4, borderRadius: 2, backgroundColor: '#e5eaf2', alignSelf: 'center', marginTop: 10 },
  sheetH: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 6,
  },
  sheetTitle: { fontSize: 17, fontFamily: front.font.semibold, color: f.ink },
  sheetX: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetScroll: { flexGrow: 0 },
  sheetBody: { paddingHorizontal: 18, paddingTop: 6, paddingBottom: 24 },

  flabel: { fontSize: 11, color: f.muted, marginTop: 14, marginBottom: 7, marginHorizontal: 2, fontFamily: front.font.regular },
  flabelFirst: { marginTop: 4 },

  fsel: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fselOpen: { borderColor: f.blue },
  fselText: { fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  chevUp: { transform: [{ rotate: '180deg' }] },

  // mini calendar
  cal: { borderWidth: 1, borderColor: f.line, backgroundColor: f.white, borderRadius: 16, padding: 14 },
  calH: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  calMonth: { fontSize: 13.5, fontFamily: front.font.semibold, color: f.ink },
  calNav: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: f.ctrl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calWd: { flexDirection: 'row', marginBottom: 4 },
  calWdText: { flex: 1, textAlign: 'center', fontSize: 10, color: f.muted, fontFamily: front.font.regular },
  calGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  calDay: { width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 3 },
  calMut: { fontSize: 12, color: '#d3d8e0', paddingVertical: 3 },
  calIn: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  calInSel: { backgroundColor: f.blue },
  calNum: { fontSize: 12, color: f.ink, fontFamily: front.font.regular },
  calNumSel: { color: f.white, fontFamily: front.font.semibold },
  calDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: f.blue, marginTop: 1 },
  calDotSel: { backgroundColor: f.white },
  calDotEmpty: { width: 4, height: 4, marginTop: 1 },

  // time field + dropdown
  timeField: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timeFieldOpen: { borderColor: f.blue },
  timeVal: { flex: 1, fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  timeDD: { borderWidth: 1, borderColor: f.line, borderRadius: 13, marginTop: 8, overflow: 'hidden' },
  timeDDScroll: { maxHeight: 190 },
  to: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: f.line,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toText: { fontSize: 13.5, color: f.ink, fontFamily: front.font.regular },
  toTextOn: { color: f.blue, fontFamily: front.font.semibold },

  // duration chips
  durs: { flexDirection: 'row', gap: 8 },
  dur: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 12,
    paddingVertical: 10,
  },
  durOn: { borderColor: f.blue, backgroundColor: f.blueSoft },
  durText: { fontSize: 12.5, color: f.softText, fontFamily: front.font.regular },
  durTextOn: { color: f.blue, fontFamily: front.font.medium },

  sheetSave: {
    backgroundColor: f.blue,
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  sheetSaveText: { fontSize: 15, fontFamily: front.font.semibold, color: f.white },
});
