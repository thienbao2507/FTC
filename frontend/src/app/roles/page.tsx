'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from './roles.module.css';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setError('');
  setLoading(true);

  const fd = new FormData(e.currentTarget);
  const email = String(fd.get('email') || '').trim();
  const password = String(fd.get('password') || '');

  try {
    const res = await fetch('http://localhost:8000/api/auth/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      let message = `HTTP ${res.status}`;
      try {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const j = await res.json();
          message = typeof j === 'string' ? j : (j.detail || JSON.stringify(j));
        } else {
          message = await res.text();
        }
      } catch (_) {}
      throw new Error(message);
    }

    const data = await res.json() as { access: string; refresh: string };
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    window.location.href = '/employees';
  } catch (err: any) {
    console.error('Login error:', err);
    setError(err?.message || 'Đăng nhập thất bại.');
  } finally {
    setLoading(false);
  }
}


  return (
    <main className={styles.page}>
      <section className={styles.sheet}>
        <Link href="/" className={styles.back}>
          <span className={styles.backIcon}>‹</span> Back
        </Link>

        <div className={styles.center}>
          <div className={styles.logo}>
            <Image
              src="/images/logofpt.png"
              alt="FPT logo"
              width={56}
              height={56}
              priority
              className={styles.brandImg}
            />
          </div>

          <h1 className={styles.title}>Yooo, welcome back!</h1>
          <p className={styles.subtitle}>
            First time here?{' '}
            <Link href="/register" className={styles.linkAccent}>
              Sign up for free
            </Link>
          </p>

          {error ? <div className={styles.error}>{error}</div> : null}

          <form className={styles.form} onSubmit={onSubmit}>
            <input
              name="email"
              type="email"
              className={styles.input}
              placeholder="Email (vd: baothien@example.com)"
              required
              autoComplete="email"
            />
            <input
              name="password"
              type="password"
              className={styles.input}
              placeholder="********"
              required
              autoComplete="current-password"
            />

            <button type="submit" className={styles.primary} disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <button className={styles.textAction} type="button">
            Sign in using magic link
          </button>

          <div className={styles.divider}>
            <span>or</span>
          </div>

          <button className={styles.sso} type="button">
            Single sign-on (SSO)
          </button>

          <p className={styles.legal}>
            You acknowledge that you read, and agree, to our{' '}
            <a href="#" className={styles.legalLink}>Terms of Service</a>{' '}
            and our{' '}
            <a href="#" className={styles.legalLink}>Privacy Policy</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
