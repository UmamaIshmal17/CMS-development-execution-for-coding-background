import ContentListPage from '../components/ContentListPage';
import { blogApi } from '../api/content';

export default function BlogList() {
  return <ContentListPage api={blogApi} basePath="/blog" title="Blog posts" />;
}
