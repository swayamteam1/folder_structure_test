import React, { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { APP_NAME } from '../constants';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

type ApiStatus = 'checking' | 'ok' | 'error';

export function HomePage() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking');

  useEffect(() => {
    let cancelled = false;

    fetch(`${API_URL}/health`)
      .then((res) => {
        if (!cancelled) setApiStatus(res.ok ? 'ok' : 'error');
      })
      .catch(() => {
        if (!cancelled) setApiStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const apiLabel =
    apiStatus === 'checking'
      ? 'Checking API…'
      : apiStatus === 'ok'
        ? 'API is reachable'
        : 'API is not reachable yet — start the backend';

  return (
    <MainLayout>
      <div className="py-20 text-center max-w-2xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">{APP_NAME}</p>
        <h1 className="mt-3 text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
          Your app is working
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          This is a clean starter. Replace this page and grow your features from here.
        </p>
        <p
          className={`mt-8 inline-flex items-center rounded-full px-4 py-2 text-sm font-medium ${
            apiStatus === 'ok'
              ? 'bg-emerald-50 text-emerald-700'
              : apiStatus === 'error'
                ? 'bg-amber-50 text-amber-800'
                : 'bg-slate-100 text-slate-600'
          }`}
        >
          {apiLabel}
        </p>
      </div>
    </MainLayout>
  );
}
