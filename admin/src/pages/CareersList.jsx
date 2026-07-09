import ContentListPage from '../components/ContentListPage';
import { careersApi } from '../api/content';

const extraColumns = [
  { field: 'department', headerName: 'Department', width: 150 },
  { field: 'location', headerName: 'Location', width: 150 },
];

export default function CareersList() {
  return <ContentListPage api={careersApi} basePath="/careers" title="Careers" extraColumns={extraColumns} />;
}
