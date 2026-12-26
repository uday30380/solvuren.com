import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';

export function AdminLogin({ onSignIn, isFirebaseConfigured }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter both your administrator email and password.');
      return;
    }

    setError('');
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
        <div className="w-full max-w-md rounded-lg border border-white/80 bg-white/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,38,74,0.09)] p-7 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-col items-start gap-4">
            <Link to="/" aria-label="Return to Solvuren website">
              <BrandLogo variant="light" size="md" />
            </Link>
            <span className="eyebrow">Admin Portal</span>
            <h1 className="font-headline text-headline-md text-primary-navy">
              Email &amp; Password Sign In
            </h1>
            <p className="font-body text-body-sm text-text-secondary">
              Sign in with your authorized Firebase email and password account to manage live
              website content, images, and submitted leads.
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
                  Add your Firebase keys to <code>.env</code> and enable Email/Password
                  Authentication in Firebase Console.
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
                disabled={!isFirebaseConfigured || submitting}
                placeholder="admin@yourdomain.com"
                className="w-full rounded-sm border border-outline bg-white/90 px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/70 focus:border-primary-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-navy disabled:bg-background-mist"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase tracking-[0.06em] text-text-secondary">
                Password
              </span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={!isFirebaseConfigured || submitting}
                placeholder="Enter your password"
                className="w-full rounded-sm border border-outline bg-white/90 px-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/70 focus:border-primary-navy focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary-navy disabled:bg-background-mist"
              />
            </label>

            <button
              type="submit"
              disabled={!isFirebaseConfigured || submitting}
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
