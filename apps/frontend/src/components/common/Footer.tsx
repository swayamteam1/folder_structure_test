import React from 'react';
import { APP_NAME } from '../../constants';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-slate-500 text-center">
        {APP_NAME} — starter is ready
      </div>
    </footer>
  );
}
