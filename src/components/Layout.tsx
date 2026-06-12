import { Link } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  backTo?: string;
  backLabel?: string;
}

export function Layout({ children, backTo, backLabel = 'Back' }: LayoutProps) {
  return (
    <div className="layout">
      <main className="layout__main">
        {backTo && (
          <Link to={backTo} className="layout__back animate-fade-in">
            ← {backLabel}
          </Link>
        )}
        {children}
      </main>
    </div>
  );
}
