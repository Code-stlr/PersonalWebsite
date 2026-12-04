import { StrictMode, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const loader = document.getElementById('boot-loader');
const reveal = loader?.querySelector('.boot-copy')?.getAnimations()[0];
root.inert = Boolean(reveal);

function PortfolioEntry() {
  useLayoutEffect(() => {
    const showPage = () => {
      loader?.remove();
      root.inert = false;
      delete document.documentElement.dataset.booting;
    };

    if (reveal && reveal.playState !== 'finished') {
      void reveal.finished.then(showPage, showPage);
    } else {
      showPage();
    }
  }, []);

  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

createRoot(root).render(<PortfolioEntry />);
