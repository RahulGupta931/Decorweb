import type { Metadata } from 'next';
import Showroom from '@/components/showroom/Showroom';
import './showroom.css';

export const metadata: Metadata = {
  title: '3D showroom',
  description: 'Turn five Arsha Export pieces around in 3D: a drum pouf, an upholstered stool, a C-shape side table, nesting tables and a fluted vase. See each finish and add it to your enquiry.',
  alternates: { canonical: '/showroom/' },
};
export default function Page() { return <Showroom />; }
