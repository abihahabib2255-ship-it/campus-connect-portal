import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';
import { formatShortDate } from '../data/campusData';

export default function StudentDashboard() {
  const { user, assignments, notes, partners, sentRequests, sendPartnerRequest } =
    useCampus();
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const overdueCount = assignments.filter((a) => a.status === 'overdue').length;
  const activeCount = assignments.filter((a) => a.status !== 'completed').length;
  const completedCount = assignments.filter(
    (a) => a.status === 'completed'
  ).length;
  const completionPct = assignments.length
    ? Math.round((completedCount / assignments.length) * 100)
    : 0;

  const upcomingAssignments = assignments
    .filter((a) => a.status !== 'completed')
    .filter(
      (a) =>
        !query ||
        a.title.toLowerCase().includes(query) ||
        a.courseCode.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query)
    )
    .slice(0, 3);

  const recentNotes = notes
    .filter(
      (n) =>
        !query ||
        n.title.toLowerCase().includes(query) ||
        n.courseCode.toLowerCase().includes(query) ||
        n.author.toLowerCase().includes(query)
    )
    .slice(0, 2);

  const featuredPartners = partners
    .filter(
      (p) =>
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.primarySubject.toLowerCase().includes(query)
    )
    .slice(0, 2);

  const firstName = user.name.split(' ')[0] || 'Maya';

  return (
    <AppShell
      title="Dashboard"
      searchPlaceholder="Search courses, notes, peers..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-col gap-6">
        {/* Welcome Banner & Quick Actions */}
        <section className="bg-light-primary text-light-on-primary rounded-lg p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-light-inverse-primary">
              Thursday, Dec 17 • Finals Week Prep
            </span>
            <h2 className="font-headline text-headline-md lg:text-headline-lg text-light-on-primary">
              Good morning, {firstName}! Ready for your CS 301 sprint?
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container">
              You have {activeCount} active assignment{activeCount === 1 ? '' : 's'}, 2
              new campus notices, and a study group session at 4:00 PM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/assignments"
              state={{ openCreate: true }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-tertiary transition-colors duration-state-change"
            >
              <Icon name="add_task" className="text-[18px]" />
              <span>Add assignment</span>
            </Link>
            <Link
              to="/notes"
              state={{ openUpload: true }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-primary-container text-light-on-primary border border-light-secondary font-label text-label-md hover:bg-light-secondary transition-colors duration-state-change"
            >
              <Icon name="upload_file" className="text-[18px]" />
              <span>Upload notes</span>
            </Link>
            <Link
              to="/ai-assistant"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface text-light-primary font-label text-label-md hover:bg-light-secondary-container transition-colors duration-state-change"
            >
              <Icon name="auto_awesome" className="text-[18px]" />
              <span>Ask AI tutor</span>
            </Link>
          </div>
        </section>

        {/* Key Academic Metrics Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          <article className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Pending tasks
              </span>
              <span className="w-9 h-9 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <Icon name="pending_actions" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {activeCount}
              </span>
              <span className="font-body text-body-sm text-light-error">
                {overdueCount} overdue
              </span>
            </div>
          </article>

          <article className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Tracker completion
              </span>
              <span className="w-9 h-9 rounded-DEFAULT bg-success-container text-on-success-container flex items-center justify-center">
                <Icon name="check_circle" className="text-[20px]" />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between">
                <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {completionPct}%
                </span>
                <span className="font-body text-body-sm text-on-success-container">
                  {completedCount} of {assignments.length} done
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-light-secondary rounded-full transition-all duration-surface-enter"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>
          </article>

          <article className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Notes available
              </span>
              <span className="w-9 h-9 rounded-DEFAULT bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
                <Icon name="folder_shared" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {notes.length + 20}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Across 5 courses
              </span>
            </div>
          </article>

          <article className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Study partners
              </span>
              <span className="w-9 h-9 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <Icon name="group_add" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {6 + sentRequests.length}
              </span>
              <span className="font-body text-body-sm text-light-secondary">
                {sentRequests.length > 0
                  ? `${sentRequests.length} requested`
                  : '2 new requests'}
              </span>
            </div>
          </article>
        </section>

        {/* Main Two-Column Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Column (8 cols): Upcoming Assignments + Recent Notes */}
          <div className="xl:col-span-8 flex flex-col gap-6">
            <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Upcoming assignments
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Prioritized by due date across your enrolled courses
                  </p>
                </div>
                <Link
                  to="/assignments"
                  className="font-label text-label-md text-light-secondary hover:underline shrink-0"
                >
                  View tracker
                </Link>
              </div>

              {upcomingAssignments.length === 0 ? (
                <p className="py-4 font-body text-body-md text-light-on-surface-variant">
                  No matching upcoming assignments.
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-light-outline-variant">
                  {upcomingAssignments.map((item) => {
                    const isOverdue = item.status === 'overdue';
                    const isProgress = item.progress >= 55 && !isOverdue;
                    return (
                      <div
                        key={item.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${
                              isOverdue
                                ? 'bg-light-error'
                                : isProgress
                                ? 'bg-light-secondary'
                                : 'bg-warning'
                            }`}
                          />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-mono-sm text-light-secondary">
                                {item.courseCode}
                              </span>
                              <span className="font-title text-title-md text-light-on-surface">
                                {item.title}
                              </span>
                            </div>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span
                            className={`font-body text-body-sm tabular-nums ${
                              isOverdue
                                ? 'text-light-error'
                                : 'text-light-on-surface-variant'
                            }`}
                          >
                            Due {formatShortDate(item.dueDate)}
                          </span>
                          <span
                            className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                              isOverdue
                                ? 'bg-light-error-container text-light-on-error-container'
                                : isProgress
                                ? 'bg-light-secondary-container text-light-on-secondary-container'
                                : 'bg-warning-container text-on-warning-container'
                            }`}
                          >
                            {isOverdue
                              ? 'Overdue'
                              : isProgress
                              ? 'In Progress'
                              : 'Pending'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Recent shared notes
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Top-rated PDFs uploaded by classmates this week
                  </p>
                </div>
                <Link
                  to="/notes"
                  className="font-label text-label-md text-light-secondary hover:underline shrink-0"
                >
                  Browse all
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentNotes.map((note) => (
                  <article
                    key={note.id}
                    className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-9 h-9 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                        <Icon name="picture_as_pdf" className="text-[20px]" />
                      </span>
                      <div>
                        <span className="font-mono text-mono-sm text-light-secondary block">
                          {note.courseCode}
                        </span>
                        <h4 className="font-title text-title-md text-light-on-surface">
                          {note.title}
                        </h4>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        By {note.author} • {note.size}
                      </span>
                      <Link
                        to="/notes"
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-secondary hover:underline"
                      >
                        <Icon name="download" className="text-[16px]" />
                        <span>{note.format}</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column (4 cols): Study Partner Matches + Notices */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Study partner matches
                </h3>
                <Link
                  to="/study-partners"
                  className="font-label text-label-md text-light-secondary hover:underline"
                >
                  Find more
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {featuredPartners.map((partner) => {
                  const isSent = sentRequests.includes(partner.id);
                  return (
                    <div
                      key={partner.id}
                      className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={partner.avatar}
                          alt={partner.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-title text-title-md text-light-on-surface truncate">
                            {partner.name}
                          </p>
                          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                            {partner.primarySubject} • Sem {partner.semester}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={isSent}
                        onClick={() => sendPartnerRequest(partner.id)}
                        className={`px-3 py-1.5 rounded-DEFAULT font-label text-label-sm transition-colors shrink-0 ${
                          isSent
                            ? 'bg-success-container text-on-success-container cursor-default'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
                        }`}
                      >
                        {isSent ? 'Sent' : 'Connect'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  University notices
                </h3>
                <Link
                  to="/notices"
                  className="font-label text-label-md text-light-secondary hover:underline"
                >
                  All notices
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                <article className="p-3.5 rounded-md bg-light-tertiary-container text-light-on-tertiary-container flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase">
                      Exam Schedule
                    </span>
                    <span className="font-mono text-mono-sm">Dec 18</span>
                  </div>
                  <h4 className="font-title text-title-md">
                    Final Exam Room Assignments Posted
                  </h4>
                  <p className="font-body text-body-sm">
                    Check your hall and seat number for CS 301 & MATH 240.
                  </p>
                </article>

                <article className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-secondary">
                      Campus Event
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      Dec 20
                    </span>
                  </div>
                  <h4 className="font-title text-title-md text-light-on-surface">
                    24-Hour Library Study Week
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Main Science Library open overnight with free coffee.
                  </p>
                </article>
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
