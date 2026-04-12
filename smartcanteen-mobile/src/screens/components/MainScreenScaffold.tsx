import type { ReactNode } from 'react';

import { MainScreenHeader } from './MainScreenHeader';
import { MainScreenLayout } from './MainScreenLayout';

type MainScreenScaffoldProps = {
  title: string;
  subtitle: string;
  avatarLabel?: string;
  showNotificationButton?: boolean;
  hasNotificationDot?: boolean;
  children: ReactNode;
};

export function MainScreenScaffold({
  title,
  subtitle,
  avatarLabel,
  showNotificationButton = false,
  hasNotificationDot = false,
  children,
}: MainScreenScaffoldProps) {
  return (
    <MainScreenLayout>
      <MainScreenHeader
        avatarLabel={avatarLabel}
        hasNotificationDot={hasNotificationDot}
        showNotificationButton={showNotificationButton}
        subtitle={subtitle}
        title={title}
      />
      {children}
    </MainScreenLayout>
  );
}
