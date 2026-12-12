import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck
} from 'lucide-react';

/**
 * Standalone Login Page Component
 * Styled in Deep Purple (#401457) and Crisp White (#FFFFFF).
 * Features a split-screen layout with a deep purple brand panel on the left
 * and a clean white authentication form container on the right.
 */
export default function Registration() {
  // Form input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // UI interaction states
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  /**
   * Validates email format and password presence/length
   */
  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  /**
   * Handles standard email/password form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate authentication network request
    setTimeout(() => {
      setIsLoading(false);
      setStatusMessage({
        type: 'success',
        text: `Welcome back! Signed in as ${email.trim()}.`
      });
    }, 1200);
  };

  /**
   * Handles simulated OAuth social login click
   */
  const handleSocialLogin = (provider) => {
    setErrors({});
    setStatusMessage({
      type: 'info',
      text: `Redirecting to ${provider} authentication...`
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FA] flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans selection:bg-[#401457] selection:text-white">
      {/* Main Split-Screen Card Container */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl shadow-[#401457]/10 border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Brand Panel (#401457 Deep Purple) */}
        <div className="lg:col-span-5 bg-[#401457] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Decorative Ambient Circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/5 pointer-events-none" />

          {/* Top Brand Mark */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#401457] flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight block leading-none">
                Aetheris
              </span>
              <span className="text-[11px] uppercase tracking-widest text-purple-200/75 font-medium">
                Enterprise Portal
              </span>
            </div>
          </div>

          {/* Center Value Proposition */}
          <div className="relative z-10 my-10 lg:my-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-purple-100 mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SSO & End-to-End Encrypted</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
              Welcome back to your workspace.
            </h1>
            <p className="text-purple-100/80 text-sm sm:text-base leading-relaxed">
              Sign in to manage your schedules, review analytics, and collaborate seamlessly with your team in one unified hub.
            </p>
          </div>

          {/* Bottom Testimonial / Trust Footer */}
          <div className="relative z-10 pt-6 border-t border-white/15">
            <p className="text-xs text-purple-100/90 italic leading-relaxed">
              “A streamlined, distraction-free experience that keeps our entire organization aligned every single day.”
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-white/20 text-white text-xs font-bold flex items-center justify-center">
                EL
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Elena Lin</p>
                <p className="text-[11px] text-purple-200/70">VP of Operations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Container (#FFFFFF Pure White) */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Form Header */}
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Sign in
              </h2>
              <p className="text-sm text-slate-500 mt-1.5">
                Enter your credentials below to access your account.
              </p>
            </div>

            {/* Feedback Banner (Success / Info) */}
            {statusMessage && (
              <div
                className={`mb-6 p-3.5 rounded-xl border flex items-start gap-2.5 text-sm ${
                  statusMessage.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-purple-50 border-[#401457]/20 text-[#401457]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium">{statusMessage.text}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email Address Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.email ? 'text-rose-500' : 'text-slate-400'
                    }`}
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="name@company.com"
                    className={`w-full pl-10 pr-4 py-3 text-sm rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                      errors.email
                        ? 'border-rose-400 focus:ring-4 focus:ring-rose-500/10'
                        : 'border-slate-200 focus:border-[#401457] focus:ring-4 focus:ring-[#401457]/10'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Password Field with Show/Hide Toggle */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusMessage({
                        type: 'info',
                        text: 'Password reset instructions have been sent if an account exists.'
                      })
                    }
                    className="text-xs font-semibold text-[#401457] hover:text-[#5c1d7d] hover:underline transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                      errors.password ? 'text-rose-500' : 'text-slate-400'
                    }`}
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: '' });
                    }}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-11 py-3 text-sm rounded-xl border bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                      errors.password
                        ? 'border-rose-400 focus:ring-4 focus:ring-rose-500/10'
                        : 'border-slate-200 focus:border-[#401457] focus:ring-4 focus:ring-[#401457]/10'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#401457] transition-colors rounded-lg"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#401457] accent-[#401457] cursor-pointer"
                  />
                  <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                    Remember me for 30 days
                  </span>
                </label>
              </div>

              {/* Primary Sign In Button (#401457) */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#401457] hover:bg-[#531b70] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-md shadow-[#401457]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-slate-400 font-medium tracking-wider">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Login Buttons (Google & GitHub) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#401457]/30 text-slate-700 font-semibold text-sm transition-all cursor-pointer"
              >
                {/* Inline Google SVG */}
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialLogin('GitHub')}
                className="flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-[#401457]/30 text-slate-700 font-semibold text-sm transition-all cursor-pointer"
              >
                {/* Inline GitHub SVG */}
                <svg
                  className="w-4 h-4 fill-slate-900"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
              </button>
            </div>

            {/* Footer Sign Up Link */}
            <p className="mt-8 text-center text-xs text-slate-500">
              Don&apos;t have an account yet?{' '}
              <button
                type="button"
                onClick={() =>
                  setStatusMessage({
                    type: 'info',
                    text: 'Workspace registration is currently invite-only. Contact your administrator.'
                  })
                }
                className="font-semibold text-[#401457] hover:underline"
              >
                Request access
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
