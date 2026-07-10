import { Check, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/smiles/BrandLogo';
import { DoctorTabBar } from '@/components/smiles/DoctorTabBar';
import {
  CLINIC_REQUESTS,
  DOCTOR_CLINIC,
  type Sev,
} from '@/features/front/doctorRequests';
import { front } from '@/theme/front';

const f = front.color;

const SEV: Record<Sev, { label: string; bg: string; color: string }> = {
  easy: { label: 'лёгкая', bg: f.greenSoft, color: f.greenText },
  mid: { label: 'средняя', bg: f.amberSoft, color: f.amberText },
  hard: { label: 'высокая', bg: f.dangerSoft, color: f.dangerText },
};

/** Заявки конкретной клиники врача — прямые запросы пациентов к «своей» клинике. */
export default function DoctorRequestsScreen() {
  const [accepted, setAccepted] = useState<string[]>([]);

  return (
    <SafeAreaView style={styles.app} edges={['top']}>
      <View style={styles.appInner}>
        <BrandLogo align="left" />
        <View style={styles.header}>
          <Text style={styles.title}>Заявки клиники</Text>
          <Text style={styles.sub}>
            Прямые запросы пациентов к «{DOCTOR_CLINIC}» · {CLINIC_REQUESTS.length} новые
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {CLINIC_REQUESTS.map((r) => {
            const sev = SEV[r.sev];
            const done = accepted.includes(r.id);
            return (
              <View key={r.id} style={styles.req}>
                <View style={styles.reqTop}>
                  <Text style={styles.reqNm}>{r.name}</Text>
                  <View style={[styles.badge, { backgroundColor: sev.bg }]}>
                    <Text style={[styles.badgeText, { color: sev.color }]}>{sev.label}</Text>
                  </View>
                </View>
                <Text style={styles.reqDesc}>{r.desc}</Text>
                <Text style={styles.reqMeta}>{r.meta}</Text>
                <View style={styles.foot}>
                  <Pressable style={styles.link} hitSlop={6}>
                    <Text style={styles.linkText}>Открыть заявку</Text>
                    <ChevronRight size={15} color={f.blue} strokeWidth={2} />
                  </Pressable>
                  {done ? (
                    <View style={[styles.accept, styles.acceptDone]}>
                      <Check size={14} color={f.greenText} strokeWidth={2.5} />
                      <Text style={styles.acceptDoneText}>Принято</Text>
                    </View>
                  ) : (
                    <Pressable
                      onPress={() => setAccepted((p) => [...p, r.id])}
                      style={({ pressed }) => [styles.accept, pressed && styles.pressed]}
                    >
                      <Text style={styles.acceptText}>Ответить</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>

        <SafeAreaView edges={['bottom']}>
          <DoctorTabBar active="inbox" />
        </SafeAreaView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: f.card },
  appInner: { flex: 1, width: '100%', maxWidth: 420, alignSelf: 'center' },

  header: { paddingHorizontal: 22, paddingTop: 16, paddingBottom: 4 },
  title: { fontSize: 20, fontFamily: front.font.semibold, color: f.ink, letterSpacing: -0.2 },
  sub: { fontSize: 12, color: f.muted, marginTop: 3, fontFamily: front.font.regular },

  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 16 },

  req: {
    borderWidth: 1,
    borderColor: f.line,
    backgroundColor: f.white,
    borderRadius: 18,
    padding: 15,
    marginBottom: 11,
  },
  reqTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  reqNm: { fontSize: 14.5, fontFamily: front.font.semibold, color: f.ink },
  badge: { borderRadius: 12, paddingHorizontal: 9, paddingVertical: 3 },
  badgeText: { fontSize: 10.5, fontFamily: front.font.medium },
  reqDesc: { fontSize: 12.5, color: f.softText, lineHeight: 18, marginTop: 7, fontFamily: front.font.regular },
  reqMeta: { fontSize: 11, color: f.muted, marginTop: 7, fontFamily: front.font.regular },

  foot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 13,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: f.line,
  },
  link: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  linkText: { fontSize: 13, color: f.blue, fontFamily: front.font.semibold },
  accept: { backgroundColor: f.blue, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 10 },
  acceptText: { fontSize: 13, fontFamily: front.font.semibold, color: f.white },
  acceptDone: { backgroundColor: f.greenSoft, flexDirection: 'row', alignItems: 'center', gap: 4 },
  acceptDoneText: { fontSize: 13, fontFamily: front.font.semibold, color: f.greenText },

  pressed: { opacity: 0.92, transform: [{ scale: 0.96 }] },
});
