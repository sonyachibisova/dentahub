import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton, SmilesStepHeader, StickyFooter } from '@/components/smiles/ui';
import { COMPLAINTS } from '@/features/request/complaints';
import { useRequest } from '@/features/request/RequestContext';
import { useBackTo } from '@/hooks/useBackTo';
import { fonts } from '@/theme/fonts';
import { tokens } from '@/theme/tokens';

export default function ProblemStep() {
  const router = useRouter();
  const goBack = useBackTo('/patient');
  const { complaintId, setComplaint } = useRequest();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SmilesStepHeader step={1} title="Что вас беспокоит?" onBack={goBack} />
        <View style={styles.grid}>
          {COMPLAINTS.map((c) => {
            const active = c.id === complaintId;
            return (
              <Pressable
                key={c.id}
                onPress={() => setComplaint(c.id)}
                style={[styles.card, active && styles.cardActive]}
              >
                <Text style={styles.emoji}>{c.emoji}</Text>
                <Text style={styles.label}>{c.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <StickyFooter>
        <PillButton
          label="Далее"
          disabled={!complaintId}
          onPress={() => router.push('/request/photos')}
        />
      </StickyFooter>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: tokens.color.background },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  card: {
    width: '47.5%',
    flexGrow: 1,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: tokens.color.border,
    backgroundColor: tokens.color.white,
    padding: 16,
    gap: 8,
  },
  cardActive: { borderColor: tokens.color.info, backgroundColor: 'rgba(219,234,254,0.6)' },
  emoji: { fontSize: 24 },
  label: { fontSize: 14, fontFamily: fonts.bold, color: tokens.color.text, lineHeight: 18 },
});
