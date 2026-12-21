import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';

const SUBJECT_CHIPS = [
  { id: 'all', label: 'All Subjects' },
  { id: 'CS', label: 'Computer Science' },
  { id: 'MATH', label: 'Mathematics' },
  { id: 'BIO', label: 'Biology' },
  { id: 'ECON', label: 'Economics' },
];

export default function NotesSharing() {
  const location = useLocation();
  const { notes, addNote, incrementNoteDownload } = useCampus();

  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showUpload, setShowUpload] = useState(
    Boolean(location.state?.openUpload)
  );
  const [downloadedId, setDownloadedId] = useState(null);

  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadSubject, setUploadSubject] = useState('CS');
  const [uploadCourse, setUploadCourse] = useState('CS 301');
  const [uploadDesc, setUploadDesc] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    if (location.state?.openUpload) {
      setShowUpload(true);
    }
  }, [location.state]);

  const query = search.trim().toLowerCase();
  const visibleNotes = notes
    .filter((n) => {
      const matchSubject = subject === 'all' || n.subject === subject;
      const matchQuery =
        !query ||
        n.title.toLowerCase().includes(query) ||
        n.courseCode.toLowerCase().includes(query) ||
        n.description.toLowerCase().includes(query) ||
        n.author.toLowerCase().includes(query);
      return matchSubject && matchQuery;
    })
    .sort((a, b) => {
      if (sortBy === 'downloads') return b.downloads - a.downloads;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const handleUpload = (e) => {
    e.preventDefault();
    if (!uploadTitle.trim()) return;
    const sizeLabel = selectedFile
      ? `${Math.max(0.1, selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
      : '1.4 MB';
    const ext = selectedFile?.name.split('.').pop()?.toUpperCase() || 'PDF';
    addNote({
      subject: uploadSubject,
      courseCode: uploadCourse,
      title: uploadTitle,
      description: uploadDesc,
      size: sizeLabel,
      format: ext,
    });
    setUploadTitle('');
    setUploadDesc('');
    setSelectedFile(null);
    setShowUpload(false);
  };

  const handleDownload = (id) => {
    incrementNoteDownload(id);
    setDownloadedId(id);
    setTimeout(() => {
      setDownloadedId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  return (
    <AppShell
      title="Notes Sharing"
      searchPlaceholder="Search PDFs, topics..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="flex flex-col gap-6">
        {/* Upload Dropzone */}
        <section className="bg-light-surface rounded-lg border border-dashed border-light-secondary p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
              <Icon name="cloud_upload" className="text-[26px]" />
            </div>
            <div>
              <h2 className="font-title text-title-lg text-light-on-surface">
                Upload PDF and study materials
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Share lecture summaries, lab guides, or exam prep sheets (PDF,
                DOCX, PPTX up to 25 MB).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowUpload((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change shrink-0 cursor-pointer"
          >
            <Icon name="upload_file" className="text-[18px]" />
            <span>{showUpload ? 'Close form' : 'Upload notes'}</span>
          </button>
        </section>

        {showUpload && (
          <section className="bg-light-surface rounded-lg border border-light-secondary p-6 shadow-sm">
            <form
              className="grid grid-cols-1 md:grid-cols-12 gap-4"
              onSubmit={handleUpload}
            >
              <label className="md:col-span-5 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Document title
                </span>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Midterm Review Packet"
                  required
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:outline-none"
                />
              </label>
              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Subject
                </span>
                <select
                  value={uploadSubject}
                  onChange={(e) => {
                    const next = e.target.value;
                    setUploadSubject(next);
                    const defaults = {
                      CS: 'CS 301',
                      MATH: 'MATH 240',
                      BIO: 'BIO 115',
                      ECON: 'ECON 202',
                    };
                    setUploadCourse(defaults[next] || 'CS 301');
                  }}
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:outline-none"
                >
                  <option value="CS">CS</option>
                  <option value="MATH">MATH</option>
                  <option value="BIO">BIO</option>
                  <option value="ECON">ECON</option>
                </select>
              </label>
              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Course code
                </span>
                <input
                  type="text"
                  value={uploadCourse}
                  onChange={(e) => setUploadCourse(e.target.value)}
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-mono text-mono-sm focus:border-light-secondary focus:outline-none"
                />
              </label>
              <label className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  File (optional)
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="text-body-sm text-light-on-surface-variant file:mr-2 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:bg-light-secondary-container file:text-light-on-secondary-container file:font-label file:text-label-sm"
                />
              </label>
              <label className="md:col-span-9 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Description
                </span>
                <input
                  type="text"
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  placeholder="Topics covered, lecture numbers, or professor notes"
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-secondary focus:outline-none"
                />
              </label>
              <div className="md:col-span-3 flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Publish notes
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Subject Category Filters & Sort */}
        <section className="bg-light-surface rounded-lg border border-light-outline-variant p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {SUBJECT_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSubject(chip.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  subject === chip.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-sm focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
          >
            <option value="recent">Recently uploaded</option>
            <option value="downloads">Most downloaded</option>
            <option value="rating">Highest rated</option>
          </select>
        </section>

        {/* Notes Grid */}
        {visibleNotes.length === 0 ? (
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-8 text-center font-body text-body-md text-light-on-surface-variant">
            No notes found for that filter.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
            {visibleNotes.map((note) => {
              const justDownloaded = downloadedId === note.id;
              return (
                <article
                  key={note.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm">
                        {note.courseCode}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {note.size} • {note.format}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {note.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {note.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={note.avatar}
                        alt={note.author}
                        className="w-7 h-7 rounded-full object-cover shrink-0"
                      />
                      <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                        {note.author} • {note.date}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownload(note.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT font-label text-label-md transition-colors cursor-pointer shrink-0 ${
                        justDownloaded
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      <Icon
                        name={justDownloaded ? 'check' : 'download'}
                        className="text-[16px]"
                      />
                      <span>{justDownloaded ? 'Saved' : 'Download'}</span>
                    </button>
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
