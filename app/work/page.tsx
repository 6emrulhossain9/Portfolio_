import type { Metadata } from 'next';
import { ProjectsSection } from '@/components/ProjectsSection';

export const metadata: Metadata = {
  title: 'Work — Md. Emrul Hossain',
};

export default function WorkPage() {
  return <ProjectsSection />;
}
