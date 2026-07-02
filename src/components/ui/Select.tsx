import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/theme/tokens';

export type Option = { label: string; value: string };

const webNoOutline: any = Platform.OS === 'web' ? { outlineStyle: 'none' } : null;

export function Select({
  value,
  options,
  onChange,
  placeholder = 'Выберите…',
}: {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);

  return (
    <View style={[styles.wrap, open && styles.wrapOpen]}>
      <Pressable style={[styles.control, webNoOutline]} onPress={() => setOpen((o) => !o)}>
        <Text style={[styles.value, !current && styles.placeholder]} numberOfLines={1}>
          {current?.label ?? placeholder}
        </Text>
        <Text style={styles.chev}>{open ? '▲' : '▼'}</Text>
      </Pressable>

      {open && (
        <View style={styles.panel}>
          <ScrollView style={styles.scroll} nestedScrollEnabled showsVerticalScrollIndicator={false}>
            {options.map((o) => {
              const active = o.value === value;
              return (
                <Pressable
                  key={o.value}
                  style={[styles.option, active && styles.optionActive, webNoOutline]}
                  onPress={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                >
                  <Text style={[styles.optionText, active && styles.optionTextActive]}>{o.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'relative', zIndex: 1 },
  wrapOpen: { zIndex: 50 },
  control: {
    height: 54,
    backgroundColor: tokens.color.white,
    borderRadius: tokens.radius.md,
    borderWidth: 1.5,
    borderColor: tokens.color.border,
    paddingHorizontal: tokens.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: { fontSize: tokens.font.sizeMd, color: tokens.color.text, flex: 1 },
  placeholder: { color: tokens.color.textMuted },
  chev: { fontSize: 12, color: tokens.color.textMuted, marginLeft: tokens.spacing.sm },
  panel: {
    position: 'absolute',
    top: 58,
    left: 0,
    right: 0,
    backgroundColor: tokens.color.background,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.color.border,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    overflow: 'hidden',
  },
  scroll: { maxHeight: 220 },
  option: { paddingHorizontal: tokens.spacing.md, paddingVertical: tokens.spacing.sm },
  optionActive: { backgroundColor: tokens.color.brandLight },
  optionText: { fontSize: tokens.font.sizeMd, color: tokens.color.text },
  optionTextActive: { color: tokens.color.brandDark, fontWeight: tokens.font.weightMedium },
});
