'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, LogIn } from 'lucide-react';
import { toast } from 'sonner';
import AppLogo from '@/components/ui/AppLogo';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        toast.error('Invalid username or password');
        return;
      }
      toast.success('Welcome, admin');
      router.push('/admin-dashboard');
    } catch {
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="govt-header-stripe text-white py-3 px-4 text-center text-sm">
        Bardoli Nagarpalika — Staff Portal
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="section-card w-full max-w-md p-8 shadow-card">
          <div className="flex flex-col items-center mb-6">
            <AppLogo size={48} />
            <h1 className="text-xl font-800 text-primary mt-3 flex items-center gap-2">
              <ShieldCheck size={22} />
              Admin Login
            </h1>
            <p className="text-sm text-muted-foreground text-center mt-1">
              Authorized municipal staff only
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                id="username"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>
          <p className="text-xs text-muted-foreground text-center mt-6">
            <Link href="/" className="hover:text-primary">
              ← Back to public portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
