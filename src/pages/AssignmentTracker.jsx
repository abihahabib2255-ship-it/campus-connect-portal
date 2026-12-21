import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';
import { formatDueDate } from '../data/campusData';

export default function AssignmentTracker() {
  const location = useLocation();
  const { assignments, addAssignment, toggleAssignmentComplete } = useCampus();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(
    Boolean(location.state?.openCreate)
  );

  const [courseCode, setCourseCode] = useState('');
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('2026-12-23');
  const [status, setStatus] = useState('pending');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (location.state?.openCreate) {
      setShowAddForm(true);
    }
  }, [location.state]);

  const counts = {
    all: assignments.length,
    pending: assignments.filter((a) => a.status === 'pending').length,
    overdue: assignments.filter((a) => a.status === 'overdue').length,
    completed: assignments.filter((a) => a.status === 'completed').length,
  };

  const completionPct = counts.all
    ? Math.round((counts.completed / counts.all) * 100)
    : 0;

  const query = search.trim().toLowerCase();
  const filtered = assignments.filter((item) => {
    const matchStatus = filter === 'all' || item.status === filter;
    const matchQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.courseCode.toLowerCase().includes(query) ||
      item.courseName.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addAssignment({
      courseCode: courseCode || 'CS 301',
      courseName: 'Coursework',
      title,
      dueDate,
      status,
      description,
    });
    setCourseCode('');
    setTitle('');
    setDueDate('2026-12-23');
    setStatus('pending');
    setDescription('');
    setShowAddForm(false);
  };

  const filterTabs = [
    { id: 'all', label: `All (${counts.all})` },
    { id: 'pending', label: `Pending (${counts.pending})` },
    { id: 'overdue', label: `Overdue (${counts.overdue})` },
    { id: 'completed', label: `Completed (${counts.completed})` },
  ];

  return (
    <AppShell
      title="Assignment Tracker"
      searchPlaceholder="Search assignments..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-col gap-6">
        {/* Progress Summary & Add Button */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Coursework Progress
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {counts.all} total assignment{counts.all === 1 ? '' : 's'}{' '}
                  tracked for Fall 2026
                </p>
              </div>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {completionPct}% Complete
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full bg-light-secondary rounded-full transition-all duration-surface-enter"
                style={{ width: `${completionPct}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4 pt-1">
              <div className="p-3 rounded-DEFAULT bg-warning-container text-on-warning-container flex items-center justify-between">
                <span className="font-label text-label-md">Pending</span>
                <span className="font-headline text-title-lg tabular-nums">
                  {counts.pending}
                </span>
              </div>
              <div className="p-3 rounded-DEFAULT bg-success-container text-on-success-container flex items-center justify-between">
                <span className="font-label text-label-md">Completed</span>
                <span className="font-headline text-title-lg tabular-nums">
                  {counts.completed}
                </span>
              </div>
              <div className="p-3 rounded-DEFAULT bg-light-error-container text-light-on-error-container flex items-center justify-between">
                <span className="font-label text-label-md">Overdue</span>
                <span className="font-headline text-title-lg tabular-nums">
                  {counts.overdue}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-light-primary text-light-on-primary rounded-lg p-6 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-headline-sm text-light-on-primary">
                Add new assignment
              </h2>
              <p className="font-body text-body-sm text-light-on-primary-container">
                Log upcoming coursework, labs, or exam prep with due dates and
                progress tracking.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-tertiary transition-colors duration-state-change cursor-pointer"
            >
              <Icon name={showAddForm ? 'close' : 'add'} className="text-[18px]" />
              <span>{showAddForm ? 'Cancel' : 'New assignment'}</span>
            </button>
          </div>
        </section>

        {/* Inline Add Assignment Form */}
        {showAddForm && (
          <section className="bg-light-surface rounded-lg border border-light-secondary p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Create Assignment
              </h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="font-label text-label-md text-light-outline hover:text-light-on-surface cursor-pointer"
              >
                Close
              </button>
            </div>
            <form
              className="grid grid-cols-1 md:grid-cols-12 gap-4"
              onSubmit={handleSubmit}
            >
              <label className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Subject name
                </span>
                <input
                  type="text"
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  placeholder="e.g. CS 301"
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
              </label>
              <label className="md:col-span-5 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Assignment title
                </span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Binary Heap Priority Queue"
                  required
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
              </label>
              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Due date
                </span>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
              </label>
              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Status
                </span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
              </label>
              <label className="md:col-span-9 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Description
                </span>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief notes, rubric requirements, or submission link"
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
                />
              </label>
              <div className="md:col-span-3 flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Save assignment
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                filter === tab.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Assignment Cards List */}
        {filtered.length === 0 ? (
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-8 text-center font-body text-body-md text-light-on-surface-variant">
            No assignments match your current filter.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {filtered.map((item) => {
              const isOverdue = item.status === 'overdue';
              const isCompleted = item.status === 'completed';
              const badgeStyle = isCompleted
                ? 'bg-success-container text-on-success-container'
                : isOverdue
                ? 'bg-light-error-container text-light-on-error-container'
                : 'bg-warning-container text-on-warning-container';
              const barColor = isCompleted
                ? 'bg-success'
                : isOverdue
                ? 'bg-light-error'
                : 'bg-light-secondary';
              const label = isCompleted
                ? 'Completed'
                : isOverdue
                ? 'Overdue'
                : 'Pending';

              return (
                <article
                  key={item.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm">
                        {item.courseCode} • {item.courseName}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm ${badgeStyle}`}
                      >
                        {label}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">
                    <div className="flex items-center justify-between font-body text-body-sm">
                      <span
                        className={
                          isCompleted
                            ? 'text-on-success-container font-label'
                            : isOverdue
                            ? 'text-light-error font-label'
                            : 'text-light-on-surface-variant'
                        }
                      >
                        {isCompleted
                          ? item.submittedLabel ||
                            `Submitted ${formatDueDate(item.dueDate)}`
                          : `Due ${formatDueDate(item.dueDate)}`}
                      </span>
                      <span
                        className={`tabular-nums ${
                          isCompleted
                            ? 'text-on-success-container'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {isCompleted ? '100%' : `${item.progress}% done`}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-surface-enter ${barColor}`}
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => toggleAssignmentComplete(item.id)}
                        className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-secondary hover:underline cursor-pointer"
                      >
                        <Icon
                          name={isCompleted ? 'undo' : 'check_circle'}
                          className="text-[16px]"
                        />
                        <span>
                          {isCompleted ? 'Mark pending' : 'Mark complete'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </AppShell>
  );
}
