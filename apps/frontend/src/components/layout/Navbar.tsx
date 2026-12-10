import React from 'react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '../../constants';

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold text-slate-900 tracking-tight">
          {APP_NAME}
        </Link>
      </div>
    </header>
  );
}
