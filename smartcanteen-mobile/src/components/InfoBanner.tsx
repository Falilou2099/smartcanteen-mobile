import { StyleSheet, Text, View } from 'react-native';

import type { InfoBanner as InfoBannerModel } from '../types';
import { colors, radii, spacing, typography } from '../theme';

type InfoBannerProps = {
  banner: InfoBannerModel;
};

const toneStyles = {
  info: { backgroundColor: colors.blue[50], borderColor: colors.blue[100], accentColor: colors.blue[500] },
  success: { backgroundColor: colors.brand[50], borderColor: colors.brand[100], accentColor: colors.brand[700] },
  warning: { backgroundColor: colors.amber[50], borderColor: colors.amber[100], accentColor: colors.amber[500] },
  danger: { backgroundColor: colors.red[50], borderColor: colors.red[100], accentColor: colors.red[500] },
} as const;

export function InfoBanner({ banner }: InfoBannerProps) {
  const tone = toneStyles[banner.tone];

  return (
    <View style={[styles.banner, { backgroundColor: tone.backgroundColor, borderColor: tone.borderColor }]}>
      <View style={[styles.icon, { backgroundColor: tone.borderColor }]}>
        <Text style={[styles.iconLabel, { color: tone.accentColor }]}>i</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: tone.accentColor }]}>{banner.title}</Text>
        <Text style={styles.message}>{banner.message}</Text>
        {banner.ctaLabel ? <Text style={[styles.cta, { color: tone.accentColor }]}>{banner.ctaLabel}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    gap: spacing[3],
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing[4],
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLabel: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
  },
  content: {
    flex: 1,
    gap: spacing[1],
  },
  title: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
  },
  message: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
  cta: {
    ...typography.textStyles.label,
  },
});
