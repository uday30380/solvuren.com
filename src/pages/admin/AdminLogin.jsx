import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';

function GoogleMark() {
  return (
    <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function AdminLogin({
  onSignIn,
  onSignInWithGoogle,
  onSendPasswordReset,
  isFirebaseConfigured,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const busy = submitting || googleLoading || resetLoading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter both your administrator email and password.');
      return;
    }

    setError('');
    setNotice('');
    setSubmitting(true);
    try {
      await onSignIn(email, password);
    } catch (err) {
      const code = err?.code || '';
      if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setError('Invalid email or password.');
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed sign-in attempts. Please wait and try again.');
      } else if (code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(err?.message || 'Unable to sign in right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    if (!onSignInWithGoogle) return;
    setError('');
    setNotice('');
    setGoogleLoading(true);
    try {
      await onSignInWithGoogle();
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      if (code === 'auth/operation-not-allowed') {
        setError(
          'Google Sign-In is not enabled yet in Firebase Console. Open Authentication -> Sign-in method -> Google -> Enable.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          'This domain is not authorized yet in Firebase Console. Add solvuren.com under Authentication -> Settings -> Authorized domains.'
        );
      } else if (code === 'auth/popup-blocked') {
        setError('Browser blocked the sign-in popup. Please allow popups for this site and try again.');
      } else {
        setError(err?.message || 'Google sign-in failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!onSendPasswordReset) return;
    if (!email.trim()) {
      setError('Type your authorized admin email address above first, then click Forgot / Set Password.');
      return;
    }
    setError('');
    setNotice('');
    setResetLoading(true);
    try {
      await onSendPasswordReset(email);
      setNotice(
        'If this email is registered in Firebase Auth, a secure password setup/reset link has been sent to your inbox.'
      );
    } catch (err) {
      if (err?.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(err?.message || 'Unable to send reset email right now.');
      }
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          'radial-gradient(circle at 12% 18%, rgba(2,150,136,0.12), transparent 42%), radial-gradient(circle at 88% 82%, rgba(0,38,74,0.12), transparent 45%), #F1F5F8',
      }}
    >
      <div className="h-[3px] w-full bg-primary-navy" aria-hidden="true" />
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-lg border border-white/80 bg-white/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,38,74,0.09)] p-7 sm:p-10 flex flex-col gap-5">
          <div className="flex flex-col items-start gap-3">
            <Link to="/" aria-label="Return to Solvuren website">
              <BrandLogo variant="light" size="md" />
            </Link>
            <span className="eyebrow">Admin Portal</span>
            <h1 className="font-headline text-headline-md text-primary-navy">
              Sign In to Admin Panel
            </h1>
            <p className="font-body text-body-sm text-text-secondary">
              Continue with an authorized Gmail account or sign in using your email and password.
            </p>
          </div>

          {!isFirebaseConfigured && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-sm border border-error/40 bg-error-container p-4 text-on-error-container"
            >
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md">Firebase Not Configured</span>
                <span className="font-body text-body-sm">
                  Add your Firebase keys to <code>.env</code> and enable Google / Email-Password
                  sign-in in Firebase Console.
                </span>
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-sm border border-error/40 bg-error-container p-3.5 text-on-error-container"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-body text-body-sm">{error}</span>
            </div>
          )}

          {notice && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-sm border border-success/50 bg-success-container p-3.5 text-on-success-container"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-body text-body-sm">{notice}</span>
            </div>
          )}

          {/* Google / Gmail Sign-In */}
          <button
            type="button"
            onClick={handleGoogle}
            disabled={!isFirebaseConfigured || busy}
            className="w-full inline-flex items-center justify-center gap-3 rounded-sm border border-outline-strong bg-white px-5 py-3 font-label text-label-md text-primary-navy shadow-sm hover:bg-background-mist transition-colors disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-primary-teal" aria-hidden="true" />
                <span>Connecting to Google...</span>
              </>
            ) : (
              <>
                <GoogleMark />
                <span>Continue with Google (Gmail)</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-3 text-[11px] font-label uppercase tracking-[0.12em] text-text-secondary">
            <span className="h-px flex-1 bg-outline" aria-hidden="true" />
            <span>or email &amp; password</span>
            <span className="h-px flex-1 bg-outline" aria-hidden="true" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                Admin Email
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={!isFirebaseConfigured || busy}
                placeholder="you@gmail.com"
                className="w-full rounded-sm border border-outline bg-white/90 px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/70 focus:border-primary-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-navy disabled:bg-background-mist"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                  Password
                </span>
                <button
                  type="button"
                  onClick={handleResetPassword}
                  disabled={!isFirebaseConfigured || busy}
                  className="font-label text-[11.5px] text-teal-deep hover:text-primary-navy underline disabled:opacity-50"
                >
                  {resetLoading ? 'Sending...' : 'Forgot / Set Password?'}
                </button>
              </span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!isFirebaseConfigured || busy}
                placeholder="Enter your password"
                className="w-full rounded-sm border border-outline bg-white/90 px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/70 focus:border-primary-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-navy disabled:bg-background-mist"
              />
            </label>

            <button
              type="submit"
              disabled={!isFirebaseConfigured || busy}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-sm bg-primary-navy px-5 py-3 font-label text-label-lg text-on-primary-navy hover:bg-teal-deep transition-colors disabled:cursor-not-allowed disabled:bg-outline disabled:text-text-secondary"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Verifying Access...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-teal-deep hover:text-primary-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
