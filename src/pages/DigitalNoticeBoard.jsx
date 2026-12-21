import { useState } from 'react';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';
import { EXAM_SCHEDULE, KEY_ACADEMIC_DATES } from '../data/campusData';

const CATEGORY_CHIPS = [
  { id: 'all', label: 'All Notices' },
  { id: 'announcement', label: 'University Announcements' },
  { id: 'exam', label: 'Exam Schedules' },
  { id: 'deadline', label: 'Important Deadlines' },
  { id: 'event', label: 'Campus Events' },
];

export default function DigitalNoticeBoard() {
  const { notices } = useCampus();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const query = search.trim().toLowerCase();

  const visibleNotices = notices.filter((n) => {
    const matchCat = category === 'all' || n.category === category;
    const matchQuery =
      !query ||
      n.title.toLowerCase().includes(query) ||
      n.body.toLowerCase().includes(query) ||
      n.source.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  const visibleExams = EXAM_SCHEDULE.filter(
    (exam) =>
      !query ||
      exam.course.toLowerCase().includes(query) ||
      exam.location.toLowerCase().includes(query)
  );

  return (
    <AppShell
      title="Digital Notice Board"
      searchPlaceholder="Search notices, exams..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-col gap-6">
        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setCategory(chip.id)}
              className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                category === chip.id
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 8 Cols: Official Announcements & Events */}
          <div className="xl:col-span-8 flex flex-col gap-4">
            {category === 'exam' ? (
              <section className="bg-light-surface rounded-lg border border-light-secondary p-6 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Final Exam Room Assignments
                  </h2>
                  <Icon name="event_note" className="text-[22px] text-light-secondary" />
                </div>
                <div className="flex flex-col divide-y divide-light-outline-variant">
                  {visibleExams.map((exam) => (
                    <div
                      key={exam.course}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="font-mono text-mono-sm text-light-secondary block">
                          {exam.course}
                        </span>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {exam.location}
                        </p>
                      </div>
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {exam.time}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ) : visibleNotices.length === 0 ? (
              <div className="bg-light-surface rounded-lg border border-light-outline-variant p-8 text-center font-body text-body-md text-light-on-surface-variant">
                No notices match your filter.
              </div>
            ) : (
              visibleNotices.map((notice) => (
                <article
                  key={notice.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-full font-label text-label-sm ${notice.badgeStyle}`}
                    >
                      {notice.badge}
                    </span>
                    <span className={`font-mono text-mono-sm ${notice.dateStyle}`}>
                      {notice.date}
                    </span>
                  </div>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {notice.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {notice.body}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {notice.source}
                    </span>
                    <span className={`font-label text-label-md ${notice.tagStyle}`}>
                      {notice.tag}
                    </span>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Right 4 Cols: Exam Schedule & Key Dates */}
          <div className="xl:col-span-4 flex flex-col gap-6">
            <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Exam Schedule
                </h3>
                <Icon
                  name="event_note"
                  className="text-[20px] text-light-secondary"
                />
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant">
                {EXAM_SCHEDULE.map((exam) => (
                  <div key={exam.course} className="py-3 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-light-secondary">
                        {exam.course}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                        {exam.time}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {exam.location}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-light-primary text-light-on-primary rounded-lg p-6 shadow-sm flex flex-col gap-3">
              <h3 className="font-title text-title-lg text-light-on-primary">
                Key Academic Dates
              </h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-primary-container">
                {KEY_ACADEMIC_DATES.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-mono-sm text-light-on-primary">
                      {item.date}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
