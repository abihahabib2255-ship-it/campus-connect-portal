import { useState } from 'react';
import AppShell from '../components/AppShell';
import Icon from '../components/Icon';
import { useCampus } from '../context/CampusContext';
import {
  COURSE_OPTIONS,
  QUICK_PROMPTS,
  generateTutorReply,
} from '../data/campusData';

export default function AiStudyAssistant() {
  const { user, messages, addChatMessage } = useCampus();

  const [search, setSearch] = useState('');
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);
  const [input, setInput] = useState('');
  const [quizSelections, setQuizSelections] = useState({});

  const query = search.trim().toLowerCase();
  const visibleMessages = messages.filter((msg) => {
    if (!query) return true;
    const textParts = [
      msg.text,
      msg.intro,
      msg.question,
      msg.tip,
      msg.bullets?.map((b) => `${b.lead} ${b.body}`).join(' '),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return textParts.includes(query);
  });

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    addChatMessage({ role: 'user', text: trimmed });
    const reply = generateTutorReply(trimmed, course);
    addChatMessage(reply);
    setInput('');
  };

  const handleSelectOption = (messageId, optIndex) => {
    setQuizSelections((prev) => ({
      ...prev,
      [messageId]: [...(prev[messageId] || []), optIndex],
    }));
  };

  return (
    <AppShell
      title="AI Study Assistant"
      searchPlaceholder="Search past chats..."
      searchValue={search}
      onSearchChange={setSearch}
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Modern Chatbot Interface */}
        <section className="xl:col-span-8 bg-light-surface rounded-lg border border-light-outline-variant shadow-sm flex flex-col overflow-hidden">
          <div className="px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-DEFAULT bg-light-primary text-light-on-primary flex items-center justify-center">
                <Icon name="auto_awesome" className="text-[20px]" />
              </div>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">
                  CampusConnect AI Tutor
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Context: CS 301 & MATH 240 Finals Prep
                </p>
              </div>
            </div>
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="px-3 py-1.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface font-label text-label-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            >
              {COURSE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Chat Thread */}
          <div className="p-6 flex flex-col gap-5">
            {visibleMessages.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant text-center py-6">
                No messages match "{search}".
              </p>
            ) : (
              visibleMessages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div
                      key={msg.id}
                      className="flex items-start justify-end gap-3"
                    >
                      <div className="max-w-xl rounded-lg rounded-tr-sm bg-light-primary text-light-on-primary px-4 py-3">
                        <p className="font-body text-body-md">{msg.text}</p>
                      </div>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                    </div>
                  );
                }

                if (msg.type === 'quiz') {
                  const chosen = quizSelections[msg.id] || [];
                  const solved = msg.options.some(
                    (o, i) => o.isCorrect && chosen.includes(i)
                  );
                  return (
                    <div key={msg.id} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                        <Icon name="quiz" className="text-[18px]" />
                      </div>
                      <div className="w-full max-w-2xl rounded-lg rounded-tl-sm bg-light-surface border border-light-secondary p-5 flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-md text-light-secondary">
                            {msg.quizLabel}
                          </span>
                          <span className="font-mono text-mono-sm text-light-outline">
                            {msg.courseCode}
                          </span>
                        </div>
                        <p className="font-title text-title-md text-light-on-surface">
                          {msg.question}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {msg.options.map((opt, idx) => {
                            const picked = chosen.includes(idx);
                            let btnStyle =
                              'border-light-outline-variant bg-light-surface-container-low hover:border-light-secondary text-light-on-surface font-body';
                            if (picked && opt.isCorrect) {
                              btnStyle =
                                'border-success bg-success-container text-on-success-container font-label';
                            } else if (picked && !opt.isCorrect) {
                              btnStyle =
                                'border-light-error bg-light-error-container text-light-on-error-container font-body';
                            }
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => handleSelectOption(msg.id, idx)}
                                className={`text-left px-4 py-2.5 rounded-DEFAULT border text-body-md transition-colors cursor-pointer ${btnStyle}`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                        {solved && (
                          <p className="font-body text-body-sm text-on-success-container bg-success-container px-3 py-2 rounded-DEFAULT">
                            {msg.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                      <Icon name="auto_awesome" className="text-[18px]" />
                    </div>
                    <div className="max-w-2xl rounded-lg rounded-tl-sm bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5">
                      <p className="font-body text-body-md text-light-on-surface">
                        {msg.intro}
                      </p>
                      {msg.bullets && (
                        <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant flex flex-col gap-1">
                          {msg.bullets.map((b) => (
                            <li key={b.lead}>
                              <strong>{b.lead}</strong> {b.body}
                            </li>
                          ))}
                        </ul>
                      )}
                      {msg.tip && (
                        <p className="font-body text-body-sm text-light-secondary">
                          {msg.tip}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Chat Input Bar */}
          <form
            className="p-4 border-t border-light-outline-variant bg-light-surface-container-low flex items-center gap-3"
            onSubmit={handleSend}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about any subject, or ask for a practice quiz..."
              className="flex-1 px-4 py-2.5 rounded-DEFAULT bg-light-surface border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer shrink-0"
            >
              <span>Ask AI</span>
              <Icon name="send" className="text-[18px]" />
            </button>
          </form>
        </section>

        {/* Right 4 Cols: Quick Prompts & Study Tip */}
        <aside className="xl:col-span-4 flex flex-col gap-6">
          <section className="bg-light-surface rounded-lg border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Quick study prompts
            </h3>
            <div className="flex flex-col gap-2.5">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setInput(item.prompt)}
                  className="text-left p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant hover:border-light-secondary font-body text-body-md text-light-on-surface transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <section className="bg-light-primary text-light-on-primary rounded-lg p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Icon
                name="tips_and_updates"
                className="text-[20px] text-light-inverse-primary"
              />
              <h3 className="font-title text-title-lg text-light-on-primary">
                Study Tip
              </h3>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container">
              Pair AI explanations with your classmates&apos; PDF cheat sheets in
              Notes Sharing for faster active recall before finals.
            </p>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
