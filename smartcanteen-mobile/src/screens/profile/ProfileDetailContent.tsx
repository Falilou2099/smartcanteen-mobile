import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type {
  AllergensAndDietsScreenData,
  HelpFaqScreenData,
  NotificationSetting,
  NotificationsScreenData,
  PaymentScreenData,
  ProfileScreenData,
  TermsOfUseScreenData,
} from '../../types';
import { colors, radii, spacing, typography } from '../../theme';
import { ProfilePill, ProfileSectionCard } from './components';

type ProfileDetailContentProps = {
  screenData: ProfileScreenData;
};

export function ProfileDetailContent({ screenData }: ProfileDetailContentProps) {
  return (
    <View style={styles.content}>
      <View style={styles.introCard}>
        <Text style={styles.introTitle}>{screenData.title}</Text>
        <Text style={styles.introDescription}>{screenData.description}</Text>
      </View>

      <ScreenSpecificContent screenData={screenData} />

      {screenData.callout ? (
        <View style={[styles.callout, getCalloutStyle(screenData.callout.tone)]}>
          <Text style={styles.calloutTitle}>{screenData.callout.title}</Text>
          <Text style={styles.calloutMessage}>{screenData.callout.message}</Text>
        </View>
      ) : null}
    </View>
  );
}

function ScreenSpecificContent({ screenData }: ProfileDetailContentProps) {
  switch (screenData.key) {
    case 'allergensAndDiets':
      return <AllergensAndDietsContent screenData={screenData} />;
    case 'notifications':
      return <NotificationsContent screenData={screenData} />;
    case 'payment':
      return <PaymentContent screenData={screenData} />;
    case 'helpFaq':
      return <HelpFaqContent screenData={screenData} />;
    case 'termsOfUse':
      return <TermsOfUseContent screenData={screenData} />;
    default:
      return null;
  }
}

function AllergensAndDietsContent({ screenData }: { screenData: AllergensAndDietsScreenData }) {
  return (
    <>
      {screenData.sections.map((section, index) => (
        <ProfileSectionCard
          key={section.id}
          title={section.title}
          description={index === 0 ? 'Préférences prises en compte au moment du choix du menu.' : undefined}
        >
          <View style={styles.tagWrap}>
            {section.items.map((item) => (
              <View key={item.label} style={styles.preferenceTile}>
                <Text style={styles.preferenceLabel}>{item.label}</Text>
                <Text style={styles.preferenceValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </ProfileSectionCard>
      ))}
    </>
  );
}

function NotificationsContent({ screenData }: { screenData: NotificationsScreenData }) {
  const [notificationItems, setNotificationItems] = useState<NotificationSetting[]>(screenData.notificationSettings);

  useEffect(() => {
    setNotificationItems(screenData.notificationSettings);
  }, [screenData.notificationSettings]);

  return (
    <>
      {screenData.sections.map((section) => (
        <ProfileSectionCard key={section.id} title={section.title}>
          {section.items.map((item) => (
            <View key={item.label} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{item.label}</Text>
              <ProfilePill label={item.value} tone="blue" />
            </View>
          ))}
        </ProfileSectionCard>
      ))}
      <ProfileSectionCard
        title="Réglages actifs"
        description="Les interrupteurs restent locaux mais reflètent l'état courant du profil."
      >
        {notificationItems.map((setting) => (
          <Pressable
            key={setting.id}
            testID={`notification-switch-${setting.id}`}
            accessibilityRole="switch"
            accessibilityState={{ checked: setting.enabled }}
            onPress={() => {
              setNotificationItems((currentItems) =>
                currentItems.map((entry) =>
                  entry.id === setting.id ? { ...entry, enabled: !entry.enabled } : entry,
                ),
              );
            }}
            style={styles.switchRow}
          >
            <View style={styles.switchCopy}>
              <Text style={styles.switchTitle}>{setting.title}</Text>
              <Text style={styles.switchDescription}>{setting.description}</Text>
            </View>
            <View
              style={[
                styles.switchTrack,
                setting.enabled ? styles.switchTrackEnabled : styles.switchTrackDisabled,
              ]}
            >
              <View
                style={[
                  styles.switchThumb,
                  setting.enabled ? styles.switchThumbEnabled : styles.switchThumbDisabled,
                ]}
              />
            </View>
          </Pressable>
        ))}
      </ProfileSectionCard>
    </>
  );
}

function PaymentContent({ screenData }: { screenData: PaymentScreenData }) {
  return (
    <>
      {screenData.sections.map((section) => (
        <ProfileSectionCard key={section.id} title={section.title}>
          {section.items.map((item, index) => (
            <View
              key={item.label}
              style={[styles.summaryRow, index === section.items.length - 1 ? styles.summaryRowLast : null]}
            >
              <Text style={styles.summaryLabel}>{item.label}</Text>
              <Text style={styles.summaryValue}>{item.value}</Text>
            </View>
          ))}
        </ProfileSectionCard>
      ))}
      <ProfileSectionCard title="Moyens enregistrés" description="Cartes de démonstration visibles dans la maquette.">
        {screenData.paymentMethods.map((method) => (
          <View key={method.id} style={styles.paymentCard}>
            <View style={styles.paymentHeader}>
              <Text style={styles.paymentBrand}>
                {method.brand} •••• {method.last4}
              </Text>
              {method.isPrimary ? <ProfilePill label="Principale" tone="brand" /> : null}
            </View>
            <Text style={styles.paymentLabel}>{method.label}</Text>
            <Text style={styles.paymentMeta}>{method.expiresLabel}</Text>
          </View>
        ))}
      </ProfileSectionCard>
    </>
  );
}

function HelpFaqContent({ screenData }: { screenData: HelpFaqScreenData }) {
  return (
    <>
      {screenData.sections.map((section) => (
        <ProfileSectionCard key={section.id} title={section.title}>
          {section.items.map((item) => (
            <View key={item.label} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{item.label}</Text>
              <Text style={styles.summaryValue}>{item.value}</Text>
            </View>
          ))}
        </ProfileSectionCard>
      ))}
      <ProfileSectionCard title="Questions fréquentes">
        {screenData.faqItems.map((item) => (
          <View key={item.id} style={styles.faqItem}>
            <Text style={styles.faqQuestion}>{item.question}</Text>
            <Text style={styles.faqAnswer}>{item.answer}</Text>
          </View>
        ))}
      </ProfileSectionCard>
    </>
  );
}

function TermsOfUseContent({ screenData }: { screenData: TermsOfUseScreenData }) {
  return (
    <>
      {screenData.sections.map((section) => (
        <ProfileSectionCard key={section.id} title={section.title}>
          {section.items.map((item) => (
            <View key={item.label} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{item.label}</Text>
              <Text style={styles.summaryValue}>{item.value}</Text>
            </View>
          ))}
        </ProfileSectionCard>
      ))}
      <ProfileSectionCard title="Mentions essentielles" description="Lecture locale dans une mise en page longue et lisible.">
        {screenData.legalSections.map((section) => (
          <View key={section.id} style={styles.legalItem}>
            <Text style={styles.legalTitle}>{section.title}</Text>
            <Text style={styles.legalBody}>{section.body}</Text>
          </View>
        ))}
      </ProfileSectionCard>
    </>
  );
}

function getCalloutStyle(tone: 'info' | 'success' | 'warning' | 'danger') {
  switch (tone) {
    case 'success':
      return {
        backgroundColor: colors.brand[50],
        borderColor: colors.brand[100],
      };
    case 'warning':
      return {
        backgroundColor: colors.amber[50],
        borderColor: colors.amber[100],
      };
    case 'danger':
      return {
        backgroundColor: colors.red[50],
        borderColor: colors.red[100],
      };
    case 'info':
    default:
      return {
        backgroundColor: colors.blue[50],
        borderColor: colors.blue[100],
      };
  }
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  introCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    padding: spacing[4],
    gap: spacing[2],
  },
  introTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  introDescription: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  tagWrap: {
    gap: spacing[2],
  },
  preferenceTile: {
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    padding: spacing[3],
    gap: spacing[1],
  },
  preferenceLabel: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  preferenceValue: {
    ...typography.textStyles.body,
    fontFamily: typography.fontFamilies.medium,
    color: colors.text,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing[2],
  },
  summaryRowLast: {
    borderBottomWidth: 0,
  },
  summaryLabel: {
    ...typography.textStyles.label,
    color: colors.mutedText,
    flex: 1,
  },
  summaryValue: {
    ...typography.textStyles.body,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing[3],
  },
  switchCopy: {
    flex: 1,
    gap: spacing[1],
  },
  switchTitle: {
    ...typography.textStyles.body,
    fontFamily: typography.fontFamilies.medium,
    color: colors.text,
  },
  switchDescription: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  switchTrack: {
    width: 48,
    height: 28,
    borderRadius: radii.pill,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  switchTrackEnabled: {
    backgroundColor: colors.brand[500],
  },
  switchTrackDisabled: {
    backgroundColor: colors.slate[300],
  },
  switchThumb: {
    width: 22,
    height: 22,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
  },
  switchThumbEnabled: {
    alignSelf: 'flex-end',
  },
  switchThumbDisabled: {
    alignSelf: 'flex-start',
  },
  paymentCard: {
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
    padding: spacing[3],
    gap: spacing[1],
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing[2],
  },
  paymentBrand: {
    ...typography.textStyles.subtitle,
    color: colors.text,
    fontFamily: typography.fontFamilies.heading,
  },
  paymentLabel: {
    ...typography.textStyles.body,
    color: colors.text,
  },
  paymentMeta: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  faqItem: {
    gap: spacing[1],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing[3],
    marginBottom: spacing[3],
  },
  faqQuestion: {
    ...typography.textStyles.body,
    fontFamily: typography.fontFamilies.medium,
    color: colors.text,
  },
  faqAnswer: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  legalItem: {
    gap: spacing[2],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing[3],
    marginBottom: spacing[3],
  },
  legalTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  legalBody: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  callout: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing[4],
    gap: spacing[2],
  },
  calloutTitle: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  calloutMessage: {
    ...typography.textStyles.body,
    color: colors.text,
  },
});
