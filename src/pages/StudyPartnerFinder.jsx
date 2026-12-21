import { useState } from 'react';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';

export default function StudyPartnerFinder() {
  const { partners, sentRequests, sendPartnerRequest } = useCampus();

  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('all');
  const [semester, setSemester] = useState('all');
  const [mode, setMode] = useState('In-person or Online');

  const query = search.trim().toLowerCase();
  const filteredPartners = partners.filter((p) => {
    const matchSubject =
      subject === 'all' ||
      p.primarySubject === subject ||
      p.courses.includes(subject);
    const matchSemester = semester === 'all' || p.semester === semester;
    const matchMode =
      mode === 'In-person or Online' ||
      p.modeFilter === mode ||
      p.mode === 'Hybrid';
    const matchQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.major.toLowerCase().includes(query) ||
      p.courses.some((c) => c.toLowerCase().includes(query)) ||
      p.bio.toLowerCase().includes(query);
    return matchSubject && matchSemester && matchMode && matchQuery;
  });

  const resetFilters = () => {
    setSubject('all');
    setSemester('all');
    setMode('In-person or Online');
    setSearch('');
  };

  return (
    <AppShell
      title="Study Partner Finder"
      searchPlaceholder="Search by name or course..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-col gap-6">
        {/* Subject & Semester Filter Bar */}
        <section className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <label className="md:col-span-4 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Subject / Course
            </span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            >
              <option value="all">All Enrolled Subjects</option>
              <option value="CS 301">CS 301 — Data Structures</option>
              <option value="MATH 240">MATH 240 — Linear Algebra</option>
              <option value="BIO 115">BIO 115 — Cell Biology</option>
              <option value="ECON 202">ECON 202 — Macroeconomics</option>
            </select>
          </label>
          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Semester
            </span>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            >
              <option value="all">Any Semester</option>
              <option value="5">Semester 5 (Junior)</option>
              <option value="3">Semester 3 (Sophomore)</option>
              <option value="7">Semester 7 (Senior)</option>
            </select>
          </label>
          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Study Mode
            </span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            >
              <option value="In-person or Online">In-person or Online</option>
              <option value="Library Meetup">Library Meetup</option>
              <option value="Virtual Video Call">Virtual Video Call</option>
            </select>
          </label>
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        </section>

        {/* Student Profile Cards Grid */}
        {filteredPartners.length === 0 ? (
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-8 text-center font-body text-body-md text-light-on-surface-variant">
            No study partners match your selected filters.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
            {filteredPartners.map((partner) => {
              const isSent = sentRequests.includes(partner.id);
              return (
                <article
                  key={partner.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={partner.avatar}
                          alt={partner.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-light-secondary-container"
                        />
                        <div>
                          <h2 className="font-title text-title-lg text-light-on-surface">
                            {partner.name}
                          </h2>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {partner.major} • {partner.semesterLabel}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm shrink-0 ${
                          partner.highlightMatch
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-light-secondary-container text-light-on-secondary-container'
                        }`}
                      >
                        {partner.match}% Match
                      </span>
                    </div>

                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {partner.bio}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {partner.courses.map((course, idx) => (
                        <span
                          key={course}
                          className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm ${
                            idx === 0
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-surface-container text-light-on-surface-variant'
                          }`}
                        >
                          {course}
                        </span>
                      ))}
                      <span className="px-2.5 py-1 rounded-sm bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
                        {partner.mode}
                      </span>
                    </div>
                  </div>

                  <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {partner.availability}
                    </span>
                    <button
                      type="button"
                      disabled={isSent}
                      onClick={() => sendPartnerRequest(partner.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT font-label text-label-md transition-colors ${
                        isSent
                          ? 'bg-success-container text-on-success-container cursor-default'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
                      }`}
                    >
                      <Icon
                        name={isSent ? 'check' : 'person_add'}
                        className="text-[18px]"
                      />
                      <span>{isSent ? 'Request sent' : 'Send request'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </AppShell>
  );
}
