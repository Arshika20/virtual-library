'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Validation errors
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // ✅ Email validation
  const validateEmail = (value: string) => {
    const normalized = value.trim().toLowerCase();
    if (!normalized) {
      setEmailError('Email is required');
      return false;
    }
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    if (!emailRegex.test(normalized)) {
      setEmailError('Invalid email format');
      return false;
    }
    setEmailError('');
    return true;
  };

  // ✅ Password validation
  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('Password is required');
      return false;
    }
    if (value.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
    if (!/[A-Z]/.test(value)) {
      setPasswordError('Password must include at least one uppercase letter');
      return false;
    }
    if (!/[a-z]/.test(value)) {
      setPasswordError('Password must include at least one lowercase letter');
      return false;
    }
    if (!/[0-9]/.test(value)) {
      setPasswordError('Password must include at least one number');
      return false;
    }
    if (!/[!@#$%^&*]/.test(value)) {
      setPasswordError('Password must include at least one special character (!@#$%^&*)');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleSignup = async (e: any) => {
    e.preventDefault();
    setError('');

    // ✅ Run validations before submitting
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    if (!isEmailValid || !isPasswordValid) return;

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: email.trim().toLowerCase(),
          password,
          role,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed');

      router.push('/login?registered=true');
    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .signup-root {
          min-height: 100vh;
          display: flex;
          font-family: 'DM Sans', sans-serif;
          background: #0f0f0f;
        }

        .signup-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
          position: relative;
          background: linear-gradient(135deg, #111 0%, #1a1a1a 100%);
          border-right: 1px solid #222;
          overflow: hidden;
        }

        .panel-noise {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .orb-1 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 70%);
          top: -60px; right: -40px;
        }
        .orb-2 {
          width: 260px; height: 260px;
          background: radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%);
          bottom: 10%; left: -40px;
        }

        .panel-brand {
          position: relative; z-index: 1;
          display: flex; align-items: center; gap: 10px;
        }
        .brand-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #6366f1, #a78bfa);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
        }
        .brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 20px; color: #fff;
          letter-spacing: 0.02em;
        }

        .panel-body {
          position: relative; z-index: 1;
        }
        .panel-body h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 3vw, 48px);
          color: #fff;
          line-height: 1.15;
          font-weight: 400;
          letter-spacing: -0.01em;
          margin-bottom: 16px;
        }
        .panel-body h1 em { font-style: italic; color: #a78bfa; }
        .panel-body p {
          font-size: 15px; color: #555;
          line-height: 1.7; font-weight: 300;
          max-width: 300px;
        }

        .perks {
          position: relative; z-index: 1;
          display: flex; flex-direction: column; gap: 16px;
        }
        .perk {
          display: flex; align-items: flex-start; gap: 14px;
        }
        .perk-icon {
          width: 34px; height: 34px; flex-shrink: 0;
          background: rgba(99,102,241,0.12);
          border: 1px solid rgba(99,102,241,0.2);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: #818cf8;
        }
        .perk-text strong {
          display: block;
          font-size: 13px; font-weight: 500; color: #ccc;
          margin-bottom: 2px;
        }
        .perk-text span { font-size: 12px; color: #444; font-weight: 300; }

        .signup-right {
          width: min(500px, 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 48px;
          background: #0f0f0f;
          overflow-y: auto;
        }

        .form-header { margin-bottom: 32px; }
        .form-eyebrow {
          font-size: 12px; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #6366f1; margin-bottom: 10px;
        }
        .form-header h2 {
          font-family: 'Playfair Display', serif;
          font-size: 26px; color: #fff;
          font-weight: 400; letter-spacing: -0.01em;
          margin-bottom: 6px;
        }
        .form-header p { font-size: 14px; color: #555; font-weight: 300; }

        .divider {
          display: flex; align-items: center; gap: 14px;
          margin-bottom: 24px;
        }
        .divider-line { flex: 1; height: 1px; background: #1e1e1e; }
        .divider-text { font-size: 12px; color: #3a3a3a; letter-spacing: 0.06em; }

        .field { margin-bottom: 18px; }
        .field-label {
          display: block;
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: #444; margin-bottom: 8px;
          transition: color 0.2s;
        }
        .field:focus-within .field-label { color: #6366f1; }

        .input-wrap { position: relative; }
        .field-input {
          width: 100%;
          padding: 13px 16px;
          background: #181818;
          border: 1px solid #2a2a2a;
          border-radius: 10px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 300;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .field-input::placeholder { color: #3a3a3a; }
        .field-input:focus {
          border-color: #6366f1;
          background: #1a1a1a;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .field-input.has-icon { padding-right: 44px; }
        .field-input.input-error {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239,68,68,0.1);
        }

        .field-error {
          margin-top: 6px;
          font-size: 12px;
          color: #f87171;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .eye-btn {
          position: absolute; right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          color: #444; padding: 4px;
          display: flex; align-items: center;
          transition: color 0.2s;
        }
        .eye-btn:hover { color: #888; }

        .role-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
          margin-top: 2px;
        }
        .role-card {
          padding: 14px 16px;
          background: #181818;
          border: 1px solid #2a2a2a;
          border-radius: 10px;
          cursor: pointer;
          display: flex; align-items: center; gap: 10px;
          transition: all 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .role-card:hover { border-color: #3a3a3a; background: #1c1c1c; }
        .role-card.active {
          border-color: #6366f1;
          background: rgba(99,102,241,0.08);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }
        .role-radio {
          width: 16px; height: 16px; flex-shrink: 0;
          border-radius: 50%;
          border: 2px solid #333;
          display: flex; align-items: center; justify-content: center;
          transition: border-color 0.2s;
        }
        .role-card.active .role-radio { border-color: #6366f1; }
        .role-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #6366f1;
          transform: scale(0);
          transition: transform 0.2s;
        }
        .role-card.active .role-dot { transform: scale(1); }
        .role-label {
          font-size: 13px; font-weight: 500;
          color: #888; transition: color 0.2s;
        }
        .role-card.active .role-label { color: #c4b5fd; }

        .error-box {
          display: flex; align-items: center; gap: 8px;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px;
          padding: 11px 14px;
          margin-bottom: 18px;
          font-size: 13px; color: #f87171;
          animation: shake 0.35s ease;
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          60% { transform: translateX(6px); }
        }

        .btn-submit {
          width: 100%; margin-top: 24px;
          padding: 14px;
          background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
          color: #fff; border: none; border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500; letter-spacing: 0.04em;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .btn-submit:hover:not(:disabled) {
          opacity: 0.92; transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(99,102,241,0.35);
        }
        .btn-submit:active:not(:disabled) { transform: translateY(0); }
        .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

        .btn-loader {
          display: inline-flex; align-items: center; gap: 8px;
        }
        .spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff; border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .form-footer {
          margin-top: 24px; text-align: center;
          font-size: 13px; color: #3a3a3a; font-weight: 300;
        }
        .form-footer a {
          color: #6366f1; text-decoration: none; font-weight: 500;
          transition: color 0.2s;
        }
        .form-footer a:hover { color: #a78bfa; }

        @media (max-width: 768px) {
          .signup-left { display: none; }
          .signup-right { width: 100%; padding: 32px 24px; }
        }
      `}</style>

      <div className="signup-root">

        {/* ── Left panel ── */}
        <div className="signup-left">
          <div className="panel-noise" />
          <div className="orb orb-1" />
          <div className="orb orb-2" />

          <div className="panel-brand">
            <div className="brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <span className="brand-name">UniLib</span>
          </div>

          <div className="panel-body">
            <h1>Join your<br /><em>reading community</em></h1>
            <p>Set up your account in seconds and start building your personal library today.</p>
          </div>

          <div className="perks">
            <div className="perk">
              <div className="perk-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </div>
              <div className="perk-text">
                <strong>Track your reading</strong>
                <span>Log books, set goals, and see your progress over time.</span>
              </div>
            </div>
            <div className="perk">
              <div className="perk-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <div className="perk-text">
                <strong>Discover new titles</strong>
                <span>Get personalised recommendations based on your taste.</span>
              </div>
            </div>
            <div className="perk">
              <div className="perk-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div className="perk-text">
                <strong>Share with others</strong>
                <span>Build reading lists and share them with friends or students.</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div className="signup-right">

          <div className="form-header">
            <p className="form-eyebrow">Free forever</p>
            <h2>Create your account</h2>
            <p>Already have one? <Link href="/login" style={{ color: '#6366f1', fontWeight: 500, textDecoration: 'none' }}>Sign in instead</Link></p>
          </div>

          <form onSubmit={handleSignup}>

            <div className="field">
              <label className="field-label">Full Name</label>
              <div className="input-wrap">
                <input
                  className="field-input"
                  placeholder="Jane Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* ✅ Email field with validation */}
            <div className="field">
              <label className="field-label">Email Address</label>
              <div className="input-wrap">
                <input
                  type="email"
                  className={`field-input ${emailError ? 'input-error' : ''}`}
                  placeholder="jane@university.edu"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    validateEmail(e.target.value);
                  }}
                  required
                />
              </div>
              {emailError && (
                <p className="field-error">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {emailError}
                </p>
              )}
            </div>

            {/* ✅ Password field with validation */}
            <div className="field">
              <label className="field-label">Password</label>
              <div className="input-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`field-input has-icon ${passwordError ? 'input-error' : ''}`}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    validatePassword(e.target.value);
                  }}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
              {passwordError && (
                <p className="field-error">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {passwordError}
                </p>
              )}
            </div>

            <div className="field">
              <label className="field-label">I am a…</label>
              <div className="role-grid">
                {[
                  { value: 'STUDENT', label: 'Student', icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  )},
                  { value: 'FACULTY', label: 'Faculty', icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                    </svg>
                  )},
                ].map(({ value, label, icon }) => (
                  <button
                    key={value}
                    type="button"
                    className={`role-card ${role === value ? 'active' : ''}`}
                    onClick={() => setRole(value)}
                  >
                    <div className="role-radio">
                      <div className="role-dot" />
                    </div>
                    <span style={{ color: role === value ? '#818cf8' : '#555', marginRight: 4 }}>{icon}</span>
                    <span className="role-label">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="error-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? (
                <span className="btn-loader">
                  <span className="spinner" />
                  Creating account…
                </span>
              ) : 'Create Account'}
            </button>

          </form>

          <p className="form-footer">
            By signing up you agree to our{' '}
            <Link href="/terms" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 500 }}>Terms</Link>
            {' '}and{' '}
            <Link href="/privacy" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 500 }}>Privacy Policy</Link>
          </p>

        </div>
      </div>
    </>
  );
}