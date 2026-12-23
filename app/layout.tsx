import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Samiksha Kenvadekar — Digital Archive',
  description: 'Building meaningful digital experiences at the intersection of technology, intelligence and creativity. Explore the work and learning of Samiksha Kenvadekar.',
  openGraph: { title: 'Samiksha Kenvadekar — Digital Archive', description: 'Building meaningful digital experiences at the intersection of technology, intelligence and creativity.', type: 'profile' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
