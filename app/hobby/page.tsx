import type { Metadata } from 'next';
import { PhotographySection } from '@/components/PhotographySection';

export const metadata: Metadata = {
  title: 'Hobby — Md. Emrul Hossain',
};

export default function HobbyPage() {
  return <PhotographySection />;
}
