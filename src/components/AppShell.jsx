import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCampus } from '../context/CampusContext';
import Icon from './Icon';

export default function AppShell({
  title,
  searchPlaceholder = 'Search...',
  searchValue = '',
  onSearchChange,
  children,
}) {
  const { user, activeAssignmentCount, noticeBadgeCount } = useCampus();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    {
      to: '/assignments',
      label: 'Assignments',
      icon: 'assignment_turned_in',
      badge: activeAssignmentCount > 0 ? activeAssignmentCount : null,
    },
    { to: '/notes', label: 'Notes Sharing', icon: 'description' },
    { to: '/study-partners', label: 'Study Partners', icon: 'groups' },
    {
      to: '/notices',
      label: 'Notice Board',
      icon: 'campaign',
      badge: noticeBadgeCount,
    },
    { to: '/ai-assistant', label: 'AI Assistant', icon: 'auto_awesome' },
  ];

  const closeMobile = () => setMobileNavOpen(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-background text-light-on-background">
      {/* Persistent Dark Navy Sidebar */}
      <aside className="w-full lg:w-64 lg:shrink-0 bg-light-primary text-light-on-primary flex flex-col justify-between lg:min-h-screen lg:sticky lg:top-0 lg:h-screen border-b lg:border-b-0 lg:border-r border-light-primary-container">
        <div className="flex flex-col">
          {/* Brand Header */}
          <div className="px-6 py-5 flex items-center justify-between border-b border-light-primary-container">
            <Link
              to="/dashboard"
              onClick={closeMobile}
              className="flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-DEFAULT bg-light-secondary flex items-center justify-center text-light-on-secondary shrink-0">
                <Icon name="school" className="text-[20px]" />
              </div>
              <div>
                <span className="font-headline text-title-md text-light-on-primary block leading-tight">
                  CampusConnect
                </span>
                <span className="font-label text-label-sm text-light-inverse-primary">
                  Student Hub
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={mobileNavOpen}
              className="lg:hidden p-2 rounded-DEFAULT text-light-on-primary-container hover:bg-light-primary-container cursor-pointer transition-colors duration-state-change"
            >
              <Icon name={mobileNavOpen ? 'close' : 'menu'} className="text-[22px]" />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav
            className={`${
              mobileNavOpen ? 'flex' : 'hidden'
            } lg:flex flex-col gap-1.5 p-4`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon name={item.icon} className="text-[20px]" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge !== null && (
                      <span
                        className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full font-label text-label-sm tabular-nums ${
                          isActive
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Mobile Sign Out */}
            <div className="lg:hidden pt-3 mt-2 border-t border-light-primary-container flex flex-col gap-2">
              <div className="flex items-center gap-3 px-2 py-1">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-light-secondary"
                />
                <div className="min-w-0">
                  <p className="font-label text-label-md text-light-on-primary truncate">
                    {user.name}
                  </p>
                  <p className="font-body text-body-sm text-light-inverse-primary truncate">
                    {user.major}
                  </p>
                </div>
              </div>
              <Link
                to="/login"
                onClick={closeMobile}
                className="flex items-center gap-2.5 px-3 py-2 rounded-DEFAULT text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary font-label text-label-md transition-colors duration-state-change"
              >
                <Icon name="logout" className="text-[18px]" />
                <span>Sign out</span>
              </Link>
            </div>
          </nav>
        </div>

        {/* Desktop Student Profile Footer */}
        <div className="hidden lg:flex flex-col gap-3 p-4 border-t border-light-primary-container">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover border border-light-secondary"
            />
            <div className="min-w-0 flex-1">
              <p className="font-label text-label-md text-light-on-primary truncate">
                {user.name}
              </p>
              <p className="font-body text-body-sm text-light-inverse-primary truncate">
                {user.major}
              </p>
            </div>
          </div>
          <Link
            to="/login"
            className="flex items-center gap-2.5 px-3 py-2 rounded-DEFAULT text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary font-label text-label-md transition-colors duration-state-change"
          >
            <Icon name="logout" className="text-[18px]" />
            <span>Sign out</span>
          </Link>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-light-surface border-b border-light-outline-variant px-6 lg:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-20">
          <h1 className="font-headline text-headline-md text-light-on-surface">
            {title}
          </h1>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex relative items-center w-64">
              <Icon
                name="search"
                className="text-[18px] text-light-outline absolute left-3 pointer-events-none"
              />
              <input
                type="search"
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-sm focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
              />
            </div>
            <Link
              to="/notices"
              aria-label="View campus notifications"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container transition-colors duration-state-change"
            >
              <Icon name="notifications" className="text-[20px]" />
              <span className="w-2 h-2 rounded-full bg-light-secondary absolute top-2 right-2" />
            </Link>
            <div className="flex items-center gap-2.5 pl-2 border-l border-light-outline-variant">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="hidden sm:inline font-label text-label-md text-light-on-surface">
                {user.term}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
