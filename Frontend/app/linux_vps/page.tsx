import ServicePage from '@/components/services/ServicePage';
import { PAGES_DATA } from '@/lib/pages_data';

export default function LinuxPage() {
  return <ServicePage data={PAGES_DATA.linux} />;
}
