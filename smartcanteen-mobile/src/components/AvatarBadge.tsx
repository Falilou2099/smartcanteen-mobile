import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, typography } from '../theme';

type AvatarBadgeProps = {
  label: string;
  size?: number;
};

export function AvatarBadge({ label, size = 32 }: AvatarBadgeProps) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: colors.brand[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.textStyles.label,
    color: colors.surface,
    fontFamily: typography.fontFamilies.heading,
  },
});
