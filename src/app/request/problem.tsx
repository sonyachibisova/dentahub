import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { StepHeader } from '@/components/ui/StepHeader';
import { COMPLAINTS } from '@/features/request/complaints';
import { useRequest } from '@/features/request/RequestContext';
import { tokens } from '@/theme/tokens';

export default function ProblemStep() {
  const router = useRouter();
  const { complaintId, setComplaint } = useRequest();

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StepHeader title="Что вас беспокоит?" step={1} total={4} />

        <View style={styles.grid}>
          {COMPLAINTS.map((c) => {
            const selected = c.id === complaintId;
            return (
              <Pressable
                key={c.id}
                onPress={() => setComplaint(c.id)}
                style={[styles.card, selected && styles.cardSelected]}
              >
                <Text style={styles.emoji}>{c.emoji}</Text>
                <Text style={[styles.label, selected && styles.labelSelected]}>
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Далее"
          disabled={!complaintId}
          onPress={() => router.push('/request/photos')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.color.background,
  },
  content: {
    padding: tokens.spacing.lg,
    paddingTop: tokens.spacing.xxl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.md,
  },
  card: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.md,
    alignItems: 'center',
    gap: tokens.spacing.sm,
    ...tokens.shadow.card,
  },
  cardSelected: {
    borderColor: tokens.color.client,
    backgroundColor: tokens.color.clientSoft,
  },
  emoji: {
    fontSize: 32,
  },
  label: {
    fontSize: tokens.font.sizeSm,
    color: tokens.color.text,
    textAlign: 'center',
    fontWeight: tokens.font.weightMedium,
  },
  labelSelected: {
    color: tokens.color.brandDark,
  },
  footer: {
    padding: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: tokens.color.border,
    backgroundColor: tokens.color.background,
  },
});
