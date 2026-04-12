import { StyleSheet, View } from 'react-native';

import { colors, radii } from '../theme';

type BellIconProps = {
  color?: string;
};

type TabIconName = 'home' | 'reserve' | 'meals' | 'profile';

type TabBarIconProps = {
  color: string;
  name: TabIconName;
  focused: boolean;
  showDot?: boolean;
};

export function BellIcon({ color = colors.slate[600] }: BellIconProps) {
  return (
    <View style={styles.bellFrame}>
      <View style={[styles.bellHandle, { borderColor: color }]} />
      <View style={[styles.bellBody, { borderColor: color }]} />
      <View style={[styles.bellClapper, { backgroundColor: color }]} />
    </View>
  );
}

export function TabBarIcon({ color, name, focused, showDot = false }: TabBarIconProps) {
  return (
    <View style={styles.tabIconFrame}>
      {name === 'home' ? <HomeIcon color={color} focused={focused} /> : null}
      {name === 'reserve' ? <ReserveIcon color={color} focused={focused} /> : null}
      {name === 'meals' ? <MealsIcon color={color} focused={focused} /> : null}
      {name === 'profile' ? <ProfileIcon color={color} focused={focused} /> : null}
      {showDot ? <View testID="tab-meals-unread-dot" style={styles.unreadDot} /> : null}
    </View>
  );
}

function HomeIcon({ color, focused }: { color: string; focused: boolean }) {
  return (
    <View style={styles.iconBox}>
      <View
        style={[
          styles.houseRoof,
          {
            borderLeftColor: color,
            borderTopColor: color,
            backgroundColor: focused ? colors.brand[50] : 'transparent',
          },
        ]}
      />
      <View style={[styles.houseBody, { borderColor: color, backgroundColor: focused ? colors.brand[50] : 'transparent' }]} />
      <View style={[styles.houseDoor, { backgroundColor: color }]} />
    </View>
  );
}

function ReserveIcon({ color, focused }: { color: string; focused: boolean }) {
  return (
    <View style={styles.iconBox}>
      <View style={[styles.plusCircle, { borderColor: color, backgroundColor: focused ? colors.brand[50] : 'transparent' }]} />
      <View style={[styles.plusVertical, { backgroundColor: color }]} />
      <View style={[styles.plusHorizontal, { backgroundColor: color }]} />
    </View>
  );
}

function MealsIcon({ color, focused }: { color: string; focused: boolean }) {
  return (
    <View style={styles.iconBox}>
      <View style={[styles.calendarBody, { borderColor: color, backgroundColor: focused ? colors.brand[50] : 'transparent' }]} />
      <View style={[styles.calendarBarLeft, { backgroundColor: color }]} />
      <View style={[styles.calendarBarRight, { backgroundColor: color }]} />
      <View style={[styles.calendarCheckShort, { backgroundColor: color }]} />
      <View style={[styles.calendarCheckLong, { backgroundColor: color }]} />
    </View>
  );
}

function ProfileIcon({ color, focused }: { color: string; focused: boolean }) {
  return (
    <View style={styles.iconBox}>
      <View style={[styles.profileHead, { borderColor: color, backgroundColor: focused ? colors.brand[50] : 'transparent' }]} />
      <View style={[styles.profileBody, { borderColor: color, backgroundColor: focused ? colors.brand[50] : 'transparent' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bellFrame: {
    width: 16,
    height: 16,
  },
  bellHandle: {
    position: 'absolute',
    top: 1,
    left: 6,
    width: 4,
    height: 4,
    borderTopLeftRadius: radii.pill,
    borderTopRightRadius: radii.pill,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderRightWidth: 1.5,
  },
  bellBody: {
    position: 'absolute',
    top: 4,
    left: 3,
    width: 10,
    height: 8,
    borderWidth: 1.5,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  bellClapper: {
    position: 'absolute',
    bottom: 1,
    left: 6,
    width: 4,
    height: 4,
    borderRadius: radii.pill,
  },
  tabIconFrame: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 22,
    height: 22,
  },
  unreadDot: {
    position: 'absolute',
    top: 1,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: radii.pill,
    backgroundColor: colors.red[400],
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  houseRoof: {
    position: 'absolute',
    top: 3,
    left: 5,
    width: 12,
    height: 12,
    transform: [{ rotate: '45deg' }],
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderTopLeftRadius: 2,
  },
  houseBody: {
    position: 'absolute',
    bottom: 2,
    left: 5,
    width: 12,
    height: 10,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  houseDoor: {
    position: 'absolute',
    bottom: 2,
    left: 10,
    width: 3,
    height: 5,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  plusCircle: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 18,
    height: 18,
    borderRadius: radii.pill,
    borderWidth: 1.5,
  },
  plusVertical: {
    position: 'absolute',
    top: 6,
    left: 10,
    width: 2,
    height: 10,
    borderRadius: radii.pill,
  },
  plusHorizontal: {
    position: 'absolute',
    top: 10,
    left: 6,
    width: 10,
    height: 2,
    borderRadius: radii.pill,
  },
  calendarBody: {
    position: 'absolute',
    top: 4,
    left: 3,
    width: 16,
    height: 15,
    borderRadius: 5,
    borderWidth: 1.5,
  },
  calendarBarLeft: {
    position: 'absolute',
    top: 2,
    left: 6,
    width: 3,
    height: 5,
    borderRadius: radii.pill,
  },
  calendarBarRight: {
    position: 'absolute',
    top: 2,
    left: 13,
    width: 3,
    height: 5,
    borderRadius: radii.pill,
  },
  calendarCheckShort: {
    position: 'absolute',
    top: 12,
    left: 7,
    width: 2,
    height: 5,
    borderRadius: radii.pill,
    transform: [{ rotate: '-45deg' }],
  },
  calendarCheckLong: {
    position: 'absolute',
    top: 9,
    left: 10,
    width: 2,
    height: 8,
    borderRadius: radii.pill,
    transform: [{ rotate: '45deg' }],
  },
  profileHead: {
    position: 'absolute',
    top: 2,
    left: 6,
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    borderWidth: 1.5,
  },
  profileBody: {
    position: 'absolute',
    bottom: 2,
    left: 4,
    width: 14,
    height: 8,
    borderWidth: 1.5,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
});
