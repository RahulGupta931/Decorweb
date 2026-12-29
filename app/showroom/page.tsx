import type { Metadata } from 'next';
import Showroom from '@/components/showroom/Showroom';
import './showroom.css';

export const metadata: Metadata = {
  title: '3D showroom',
  description: 'Turn Arsha Export pieces around in 3D, one for every item we make: lamps, small furniture, ceramic, mirrors, knobs and handles, and garden décor.',
  alternates: { canonical: '/showroom/' },
};
export default function Page() { return <Showroom />; }
