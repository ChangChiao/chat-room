'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/lib/auth-store';

const decodeToken = (token: string | null) => {
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const token = searchParams.get('error') ? null : searchParams.get('token');
  const status = decodeToken(token) ? 'success' : 'error';

  useEffect(() => {
    const payload = decodeToken(token);

    if (!token || !payload) {
      const timer = setTimeout(() => router.push('/auth/login'), 3000);
      return () => clearTimeout(timer);
    }

    login(
      {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        avatar: payload.avatar,
        isGoogleUser: true,
        createdAt: new Date().toISOString(),
      },
      token,
    );
    router.push('/chat');
  }, [token, router, login]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        {status === 'success' && (
          <div>
            <div className="text-green-600 text-5xl mb-4">✓</div>
            <p className="text-gray-600">Login successful! Redirecting...</p>
          </div>
        )}
        
        {status === 'error' && (
          <div>
            <div className="text-red-600 text-5xl mb-4">✗</div>
            <p className="text-gray-600">Login failed. Redirecting to login page...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <CallbackContent />
    </Suspense>
  );
}