import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import Icon from '../components/Icon';

export default function LoginSignup() {
  const navigate = useNavigate();
  const { updateUserProfile } = useCampus();

  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotBanner, setShowForgotBanner] = useState(false);

  const [loginEmail, setLoginEmail] = useState('maya.lin@northbridge.edu');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');

  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [major, setMajor] = useState('');
  const [semester, setSemester] = useState('Semester 5 (Junior)');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail.trim()) {
      updateUserProfile({ email: loginEmail.trim() });
    }
    navigate('/dashboard');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: fullName.trim() || 'Maya Lin',
      email: signupEmail.trim() || 'maya.lin@northbridge.edu',
      major: major.trim() ? `B.S. ${major.trim()}` : 'B.S. Computer Science',
      semester,
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-background text-light-on-background">
      {/* Left Brand & Campus Showcase Panel */}
      <aside className="lg:col-span-6 bg-light-primary text-light-on-primary p-8 lg:p-12 flex flex-col justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-md bg-light-secondary flex items-center justify-center text-light-on-secondary shrink-0">
            <Icon name="school" className="text-[24px]" />
          </div>
          <div>
            <span className="font-headline text-headline-sm text-light-on-primary block leading-tight">
              CampusConnect
            </span>
            <span className="font-label text-label-sm text-light-inverse-primary">
              Smart University Collaboration
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6 max-w-lg my-auto">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
            Your entire semester, organized in one place.
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
            Track upcoming assignments, exchange peer-reviewed lecture notes,
            match with study partners, and get instant help from your AI Study
            Assistant.
          </p>

          <div className="rounded-lg overflow-hidden border border-light-primary-container bg-light-primary-container shadow-md">
            <img
              src={`${import.meta.env.BASE_URL}images/campus_collaboration.jpg`}
              alt="University students collaborating at a bright library table"
              className="w-full h-56 object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="bg-light-primary-container rounded-md p-4">
              <span className="font-headline text-headline-md text-light-on-primary tabular-nums block">
                14,200+
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                Active students
              </span>
            </div>
            <div className="bg-light-primary-container rounded-md p-4">
              <span className="font-headline text-headline-md text-light-on-primary tabular-nums block">
                8,450
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                Shared notes
              </span>
            </div>
            <div className="bg-light-primary-container rounded-md p-4">
              <span className="font-headline text-headline-md text-light-on-primary tabular-nums block">
                98%
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                On-time tasks
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-light-inverse-primary font-body text-body-sm border-t border-light-primary-container pt-6">
          <span>Fall Semester 2026</span>
          <span>Supported by University IT</span>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10 lg:p-12 bg-light-background">
        <div className="w-full max-w-md bg-light-surface rounded-xl border border-light-outline-variant p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {mode === 'login' ? 'Welcome back' : 'Join CampusConnect'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {mode === 'login'
                ? 'Sign in with your university email to open your dashboard.'
                : 'Create your student profile with your .edu email address.'}
            </p>
          </div>

          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-DEFAULT bg-light-surface-container"
            role="tablist"
            aria-label="Authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => setMode('login')}
              className={`py-2 px-4 rounded-sm font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                mode === 'login'
                  ? 'bg-light-surface text-light-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => setMode('signup')}
              className={`py-2 px-4 rounded-sm font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                mode === 'signup'
                  ? 'bg-light-surface text-light-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Sign up
            </button>
          </div>

          {mode === 'login' ? (
            <form className="flex flex-col gap-4" onSubmit={handleLogin}>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  University email
                </span>
                <div className="relative flex items-center">
                  <Icon
                    name="mail"
                    className="text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@university.edu"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    Password
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowForgotBanner((prev) => !prev)}
                    className="font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Icon
                    name="lock"
                    className="text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-10 pr-10 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 text-light-outline hover:text-light-on-surface cursor-pointer"
                  >
                    <Icon
                      name={showPassword ? 'visibility_off' : 'visibility'}
                      className="text-[18px]"
                    />
                  </button>
                </div>
              </label>

              {showForgotBanner && (
                <div className="p-3 rounded-DEFAULT bg-light-tertiary-container text-light-on-tertiary-container font-body text-body-sm flex items-center gap-2">
                  <Icon name="info" className="text-[18px] shrink-0" />
                  <span>
                    A password reset link can be sent to your university email
                    address.
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded-sm border-light-outline-variant text-light-primary focus:ring-light-secondary"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Keep me signed in
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 transition-colors duration-state-change cursor-pointer"
                >
                  Log in to CampusConnect
                </button>

                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-tertiary-container transition-colors duration-state-change cursor-pointer"
                >
                  Create student account
                </button>
              </div>
            </form>
          ) : (
            <form className="flex flex-col gap-4" onSubmit={handleSignup}>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya Lin"
                  required
                  className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  University email
                </span>
                <div className="relative flex items-center">
                  <Icon
                    name="mail"
                    className="text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="student@northbridge.edu"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Major
                  </span>
                  <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    placeholder="Computer Science"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Semester
                  </span>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  >
                    <option>Semester 5 (Junior)</option>
                    <option>Semester 1 (Freshman)</option>
                    <option>Semester 3 (Sophomore)</option>
                    <option>Semester 7 (Senior)</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Create password
                </span>
                <div className="relative flex items-center">
                  <Icon
                    name="lock"
                    className="text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                  />
                  <input
                    type="password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    required
                    minLength={8}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </div>
              </label>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                Create account
              </button>
            </form>
          )}

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-light-outline-variant" />
            <span className="px-3 font-label text-label-sm text-light-outline">
              OR CONTINUE WITH
            </span>
            <div className="flex-grow border-t border-light-outline-variant" />
          </div>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="verified_user" className="text-[18px] text-light-secondary" />
            <span>University Single Sign-On (SSO)</span>
          </button>
        </div>
      </main>
    </div>
  );
}
