import { useMemo, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { tokens } from '@/theme/tokens';
import { useSchedule, type Appointment } from './ScheduleContext';
import {
  GRID_END_HOUR,
  GRID_START_HOUR,
  nowFraction,
  slotFromTime,
  TOTAL_SLOTS,
  timeFromSlot,
  weekDates,
  type DayMeta,
} from './time';

const TIME_GUTTER = 44;
const SLOT_HEIGHT = 30; // px на 30 минут
const GRID_HEIGHT = TOTAL_SLOTS * SLOT_HEIGHT;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function WeekGrid() {
  const { appointments, move } = useSchedule();
  const days = useMemo(() => weekDates(), []);
  const [gridWidth, setGridWidth] = useState(0);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const dayWidth = gridWidth > 0 ? (gridWidth - TIME_GUTTER) / 7 : 0;
  const dayIndexByDate = useMemo(() => {
    const m = new Map<string, number>();
    days.forEach((d, i) => m.set(d.date, i));
    return m;
  }, [days]);

  const hours = [];
  for (let h = GRID_START_HOUR; h < GRID_END_HOUR; h++) hours.push(h);
  const nowFrac = nowFraction();

  return (
    <View style={styles.wrap} onLayout={(e: LayoutChangeEvent) => setGridWidth(e.nativeEvent.layout.width)}>
      {/* Шапка с днями */}
      <View style={styles.headerRow}>
        <View style={{ width: TIME_GUTTER }} />
        {days.map((d) => (
          <View key={d.date} style={[styles.dayHead, { width: dayWidth }]}>
            <Text style={[styles.dayName, d.isToday && styles.todayText]}>{d.weekdayShort}</Text>
            <View style={[styles.dayNumWrap, d.isToday && styles.dayNumToday]}>
              <Text style={[styles.dayNum, d.isToday && styles.dayNumTodayText]}>{d.dayNum}</Text>
            </View>
          </View>
        ))}
      </View>

      <ScrollView
        style={styles.scroll}
        scrollEnabled={draggingId === null}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.grid, { height: GRID_HEIGHT }]}>
          {/* Часовые линии и подписи времени */}
          {hours.map((h, i) => (
            <View key={h} style={[styles.hourLine, { top: i * 2 * SLOT_HEIGHT }]}>
              <Text style={styles.hourLabel}>{String(h).padStart(2, '0')}:00</Text>
              <View style={styles.hourRule} />
            </View>
          ))}

          {/* Вертикальные разделители дней */}
          {days.map((_, i) => (
            <View
              key={i}
              style={[styles.dayDivider, { left: TIME_GUTTER + i * dayWidth }]}
            />
          ))}

          {/* Линия текущего времени */}
          {nowFrac !== null && gridWidth > 0 && (
            <View style={[styles.nowLine, { top: nowFrac * GRID_HEIGHT, left: TIME_GUTTER, width: gridWidth - TIME_GUTTER }]}>
              <View style={styles.nowDot} />
            </View>
          )}

          {/* Записи */}
          {gridWidth > 0 &&
            appointments.map((a) => {
              const dayIndex = dayIndexByDate.get(a.date);
              if (dayIndex === undefined) return null; // вне видимой недели
              const slot = slotFromTime(a.time);
              if (slot < 0 || slot >= TOTAL_SLOTS) return null;
              const slotCount = Math.max(1, a.durationMin / 30);
              return (
                <AppointmentBlock
                  key={a.id}
                  appt={a}
                  dayIndex={dayIndex}
                  slot={slot}
                  slotCount={slotCount}
                  dayWidth={dayWidth}
                  days={days}
                  dragging={draggingId === a.id}
                  setDragging={(on) => setDraggingId(on ? a.id : null)}
                  onMove={move}
                />
              );
            })}
        </View>
      </ScrollView>
    </View>
  );
}

type BlockProps = {
  appt: Appointment;
  dayIndex: number;
  slot: number;
  slotCount: number;
  dayWidth: number;
  days: DayMeta[];
  dragging: boolean;
  setDragging: (on: boolean) => void;
  onMove: (id: string, date: string, time: string) => void;
};

function AppointmentBlock({
  appt,
  dayIndex,
  slot,
  slotCount,
  dayWidth,
  days,
  dragging,
  setDragging,
  onMove,
}: BlockProps) {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) > 4 || Math.abs(g.dy) > 4,
        onPanResponderGrant: () => setDragging(true),
        onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
          useNativeDriver: false,
        }),
        onPanResponderRelease: (_e, g) => {
          const dCols = Math.round(g.dx / dayWidth);
          const dSlots = Math.round(g.dy / SLOT_HEIGHT);
          const newDay = clamp(dayIndex + dCols, 0, days.length - 1);
          const newSlot = clamp(slot + dSlots, 0, TOTAL_SLOTS - slotCount);
          pan.setValue({ x: 0, y: 0 });
          setDragging(false);
          if (newDay !== dayIndex || newSlot !== slot) {
            onMove(appt.id, days[newDay].date, timeFromSlot(newSlot));
          }
        },
        onPanResponderTerminate: () => {
          pan.setValue({ x: 0, y: 0 });
          setDragging(false);
        },
      }),
    [dayIndex, slot, slotCount, dayWidth, days, appt.id, onMove, pan, setDragging]
  );

  const isTender = appt.source === 'tender';

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.block,
        {
          left: TIME_GUTTER + dayIndex * dayWidth + 2,
          top: slot * SLOT_HEIGHT + 1,
          width: dayWidth - 4,
          height: slotCount * SLOT_HEIGHT - 2,
          backgroundColor: isTender ? tokens.color.dentist : tokens.color.dentistSoft,
          transform: pan.getTranslateTransform(),
          zIndex: dragging ? 100 : 1,
          opacity: dragging ? 0.92 : 1,
        },
        dragging && styles.blockDragging,
      ]}
    >
      <Text style={[styles.blockTime, isTender && styles.blockTimeOnBrand]} numberOfLines={1}>
        {appt.time}
      </Text>
      <Text style={[styles.blockTitle, isTender && styles.blockTitleOnBrand]} numberOfLines={2}>
        {appt.title}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.border,
    paddingBottom: tokens.spacing.sm,
  },
  dayHead: { alignItems: 'center', gap: 2 },
  dayName: { fontSize: tokens.font.sizeXs, color: tokens.color.textMuted, textTransform: 'capitalize' },
  todayText: { color: tokens.color.dentistDeep, fontWeight: tokens.font.weightBold },
  dayNumWrap: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  dayNumToday: { backgroundColor: tokens.color.dentist },
  dayNum: { fontSize: tokens.font.sizeSm, color: tokens.color.text, fontWeight: tokens.font.weightMedium },
  dayNumTodayText: { color: tokens.color.ink },

  scroll: { flex: 1 },
  grid: { position: 'relative', width: '100%' },

  hourLine: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center' },
  hourLabel: { width: TIME_GUTTER, fontSize: 11, color: tokens.color.textMuted, paddingRight: 4, textAlign: 'right' },
  hourRule: { flex: 1, height: 1, backgroundColor: tokens.color.border },
  dayDivider: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: tokens.color.border },

  nowLine: { position: 'absolute', height: 2, backgroundColor: tokens.color.accent },
  nowDot: { position: 'absolute', left: -3, top: -2, width: 6, height: 6, borderRadius: 3, backgroundColor: tokens.color.accent },

  block: {
    position: 'absolute',
    borderRadius: tokens.radius.sm,
    paddingHorizontal: 6,
    paddingVertical: 3,
    overflow: 'hidden',
  },
  blockDragging: {
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  blockTime: { fontSize: 10, fontWeight: tokens.font.weightBold, color: tokens.color.dentistDeep },
  blockTimeOnBrand: { color: tokens.color.ink },
  blockTitle: { fontSize: 11, color: tokens.color.dentistDeep, lineHeight: 13 },
  blockTitleOnBrand: { color: tokens.color.ink },
});
