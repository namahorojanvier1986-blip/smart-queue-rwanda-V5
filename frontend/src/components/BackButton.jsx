import { useLocation, useNavigate } from 'react-router-dom';
import { getSession } from '../api.js';
import { useApp } from '../i18n.jsx';

// Where "Back" goes when the page was opened directly (no earlier page in this app)
function parentOf(pathname) {
  if (pathname.startsWith('/track/')) return '/track';
  if (pathname === '/staff/teller' && getSession()?.user?.role === 'admin') return '/staff/admin';
  return '/';
}

/** True when the user reached this page by clicking inside the app (so there is a page to go back to). */
export function useHasHistory() {
  return useLocation().key !== 'default';
}

/**
 * Back button: returns to the previous page (or dashboard tab).
 * If the page was opened directly from a link or bookmark, it goes to the parent page instead.
 * variant="dark" is for dark headers (kiosk, display board).
 */
export default function BackButton({ variant = 'light', fallback }) {
  const navigate = useNavigate();
  const location = useLocation();
  const hasHistory = useHasHistory();
  const { t } = useApp();

  const goBack = () => {
    if (hasHistory) navigate(-1);
    else navigate(fallback || parentOf(location.pathname), { replace: true });
  };

  return (
    <button type="button" className={`btn btn-sm btn-back ${variant === 'dark' ? 'btn-back-dark' : ''}`} onClick={goBack}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M10 3 L5 8 L10 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {t('nav.back')}
    </button>
  );
}
