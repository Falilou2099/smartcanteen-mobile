import { ScreenContainer } from '../components/ScreenContainer';

type PlaceholderScreenProps = {
  title: string;
  description: string;
};

export function PlaceholderScreen({ title, description }: PlaceholderScreenProps) {
  return <ScreenContainer title={title} description={description} />;
}
