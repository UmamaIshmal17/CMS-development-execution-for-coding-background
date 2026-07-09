import ContentListPage from '../components/ContentListPage';
import { servicesApi } from '../api/content';

export default function ServicesList() {
  return <ContentListPage api={servicesApi} basePath="/services" title="Services" />;
}
