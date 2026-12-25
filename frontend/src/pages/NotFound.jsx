import { Link } from 'react-router-dom';
import { EmptyState } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <div className="page">
      <EmptyState title="找不到這個頁面">
        網址可能打錯了，或頁面已經移除。<Link to="/">回活動列表</Link>
      </EmptyState>
    </div>
  );
}
