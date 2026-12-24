import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element missing');

const root = createRoot(container);
// As a transition, so building this long page is done in slices and a tap or a
// scroll is never kept waiting. Until it commits, the opening screen that the
// build put into index.html stays where it is.
startTransition(() =>
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
);
