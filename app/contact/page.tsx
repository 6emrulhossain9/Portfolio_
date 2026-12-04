import type { Metadata } from 'next';
import { ContactSection } from '@/components/ContactFooter';

export const metadata: Metadata = {
  title: 'Contact — Md. Emrul Hossain',
};

export default function ContactPage() {
  return <ContactSection />;
}
