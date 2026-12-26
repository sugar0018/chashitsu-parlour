import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { MotionConfig } from 'framer-motion';
import App from './App.tsx';

export function render(): string {
  return renderToString(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </StrictMode>,
  );
}
