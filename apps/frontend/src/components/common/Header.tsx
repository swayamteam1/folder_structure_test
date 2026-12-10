import React from 'react';
import { APP_NAME } from '../../constants';

export function Header({ title = APP_NAME }: { title?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
    </div>
  );
}
