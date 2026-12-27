import { createRoot } from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

function showBootFallback(message: string): void {
  const root = document.getElementById('root');
  if (!root) return;
  root.replaceChildren();

  const wrap = document.createElement('div');
  wrap.style.cssText =
    'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 40%,#0f1b33 0%,#070b14 72%);color:#f1f5f9;font-family:system-ui,-apple-system,sans-serif;text-align:center;';

  const card = document.createElement('div');
  card.style.cssText =
    'max-width:420px;width:100%;border-radius:16px;background:#0c1426;border:1px solid rgba(255,255,255,0.14);padding:24px;';

  const h1 = document.createElement('h1');
  h1.textContent = 'Unable to Start Game';
  h1.style.cssText = 'margin:0 0 8px;font-size:20px;font-weight:800;color:#fff;';

  const p = document.createElement('p');
  p.textContent = message;
  p.style.cssText = 'margin:0 0 16px;font-size:13px;line-height:1.5;color:#cbd5e1;word-break:break-word;';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Reload Game';
  btn.style.cssText =
    'padding:10px 20px;border:0;border-radius:12px;background:#38bdf8;color:#020617;font-weight:800;font-size:13px;cursor:pointer;';
  btn.addEventListener('click', () => window.location.reload());

  card.append(h1, p, btn);
  wrap.appendChild(card);
  root.appendChild(wrap);
}

window.addEventListener('error', (event) => {
  console.error('[Global Error]', event.message, event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('[Unhandled Rejection]', event.reason);
});

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root mount element (#root) was not found in index.html.');
  }
  createRoot(rootElement).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
  (window as Window & { __gameBooted?: boolean }).__gameBooted = true;
} catch (error) {
  console.error('[Boot Error]', error);
  showBootFallback(
    error instanceof Error ? error.message : 'An unexpected error prevented the game from loading.'
  );
}
