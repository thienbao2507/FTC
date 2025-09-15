'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from './login.module.css';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const fd = new FormData(e.currentTarget);
      const email = String(fd.get('username') || '').trim(); // map username -> email
      const password = String(fd.get('password') || '');

      const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const res = await fetch(`${api}/api/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();
      let data: any = {};
      try { data = text ? JSON.parse(text) : {}; } catch { }

      if (!res.ok) {
        throw new Error(data?.detail || text || `Login failed (${res.status})`);
      }

      // backend trả thông tin user (chưa có JWT) → lưu tạm
      localStorage.setItem('user', JSON.stringify(data));
      window.location.href = '/homepage';
    } catch (err: any) {
      setError(err?.message || 'Login error');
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

          {/* Hiển thị lỗi */}
          {error ? <div className={styles.error}>{error}</div> : null}

          <form className={styles.form} onSubmit={onSubmit}>
            <input
              name="username"                          // ← thêm name
              type="text"
              className={styles.input}
              placeholder="Username (vd: baothien)"
              required
              autoComplete="username"
            />
            <input
              name="password"                          // ← thêm name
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
