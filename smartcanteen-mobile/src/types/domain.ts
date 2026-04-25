export type ReservationStatus = 'upcoming' | 'completed' | 'cancelled';
export type ScreenScenario = 'success' | 'empty' | 'error';
export type AsyncStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';
export type MealFilterCategory = 'all' | 'upcoming' | 'completed' | 'cancelled' | 'unread';
export type NotificationChannel = 'push' | 'email' | 'sms';
export type PaymentMethodStatus = 'configured' | 'pending';
export type TagTone = 'neutral' | 'success' | 'warning' | 'info';
export type CalloutTone = 'info' | 'success' | 'warning' | 'danger';

export type AsyncState<T> = {
  status: AsyncStatus;
  data: T | null;
  error: string | null;
};

export type AuthSession = {
  id: string;
  email: string;
  fullName: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type MealOptionTag = {
  id: string;
  label: string;
  tone: TagTone;
};

export type MealOption = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tags: MealOptionTag[];
  caloriesLabel?: string;
  priceLabel?: string;
};

export type ReservationSlot = {
  id: string;
  label: string;
  startsAt: string;
  endsAt: string;
  remainingMeals: number;
  availabilityText: string;
  lowAvailability?: boolean;
};

export type ReservationDay = {
  id: string;
  isoDate: string;
  weekdayLabel: string;
  shortWeekdayLabel: string;
  dayOfMonth: number;
  monthLabel: string;
  availabilityLabel: string;
  isToday?: boolean;
  isTomorrow?: boolean;
};

export type Reservation = {
  id: string;
  createdAt: string;
  status: ReservationStatus;
  pickupCode: string;
  isUnread: boolean;
  day: ReservationDay;
  slot: ReservationSlot;
  meal: MealOption;
  notes?: string;
};

export type MealFilter = {
  category: MealFilterCategory;
  dayId?: string;
};

export type ImpactStat = {
  id: string;
  value: string;
  label: string;
  description?: string;
};

export type InfoBanner = {
  tone: CalloutTone;
  title: string;
  message: string;
  ctaLabel?: string;
};

export type HomeSummary = {
  greeting: string;
  subtitle: string;
  reservedMealsCount: number;
  activeReservationsCount: number;
  nextReservation: Reservation | null;
  impactStats: ImpactStat[];
  infoBanner: InfoBanner;
  quickTip: string;
};

export type ProfileStat = {
  id: string;
  value: string;
  label: string;
};

export type UserProfile = {
  id: string;
  fullName: string;
  initials: string;
  roleLabel: string;
  company: string;
  subtitle: string;
  email: string;
  phone: string;
  mealPreferencesSummary: string;
  memberSinceLabel: string;
  walletBalanceLabel: string;
  stats: ProfileStat[];
};

export type NotificationSetting = {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  channel: NotificationChannel;
};

export type PaymentMethod = {
  id: string;
  brand: string;
  last4: string;
  label: string;
  expiresLabel: string;
  isPrimary: boolean;
  status: PaymentMethodStatus;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type LegalSection = {
  id: string;
  title: string;
  body: string;
};

export type DetailItem = {
  label: string;
  value: string;
};

export type ProfileDetailSection = {
  id: string;
  title: string;
  description?: string;
  items: DetailItem[];
};

export type ProfileScreenKey =
  | 'allergensAndDiets'
  | 'notifications'
  | 'payment'
  | 'helpFaq'
  | 'termsOfUse';

type ProfileScreenBase = {
  key: ProfileScreenKey;
  title: string;
  description: string;
  sections: ProfileDetailSection[];
  callout?: InfoBanner;
};

export type AllergensAndDietsScreenData = ProfileScreenBase & {
  key: 'allergensAndDiets';
};

export type NotificationsScreenData = ProfileScreenBase & {
  key: 'notifications';
  notificationSettings: NotificationSetting[];
};

export type PaymentScreenData = ProfileScreenBase & {
  key: 'payment';
  paymentMethods: PaymentMethod[];
};

export type HelpFaqScreenData = ProfileScreenBase & {
  key: 'helpFaq';
  faqItems: FAQItem[];
};

export type TermsOfUseScreenData = ProfileScreenBase & {
  key: 'termsOfUse';
  legalSections: LegalSection[];
};

export type ProfileScreenData =
  | AllergensAndDietsScreenData
  | NotificationsScreenData
  | PaymentScreenData
  | HelpFaqScreenData
  | TermsOfUseScreenData;

export type ReservationOptionsData = {
  days: ReservationDay[];
  slots: ReservationSlot[];
  mealOptions: MealOption[];
  infoBanner: InfoBanner;
};

export type SubmitReservationInput = {
  dayId: string;
  slotId: string;
  mealOptionId: string;
  notes?: string;
};

export type AppScenarioFlags = {
  home: ScreenScenario;
  reserveOptions: ScreenScenario;
  reserveSubmission: ScreenScenario;
  meals: ScreenScenario;
  profile: ScreenScenario;
  profileDetails: Record<ProfileScreenKey, ScreenScenario>;
};
