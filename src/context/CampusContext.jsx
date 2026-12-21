import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_USER,
  INITIAL_ASSIGNMENTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_NOTES,
  INITIAL_NOTICES,
  INITIAL_PARTNERS,
} from '../data/campusData';

const CampusContext = createContext(null);

const STORAGE_KEY = 'campusconnect_state_v1';

const withBase = (path) =>
  typeof path === 'string' && path.startsWith('/images/')
    ? `${import.meta.env.BASE_URL}${path.slice(1)}`
    : path;

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.user) {
      parsed.user.avatar = withBase(parsed.user.avatar);
    }
    if (Array.isArray(parsed?.notes)) {
      parsed.notes = parsed.notes.map((note) => ({
        ...note,
        avatar: withBase(note.avatar),
      }));
    }
    return parsed;
  } catch {
    return null;
  }
}

export function CampusProvider({ children }) {
  const saved = loadSavedState();

  const [user, setUser] = useState(saved?.user || DEFAULT_USER);
  const [assignments, setAssignments] = useState(
    saved?.assignments || INITIAL_ASSIGNMENTS
  );
  const [notes, setNotes] = useState(saved?.notes || INITIAL_NOTES);
  const [sentRequests, setSentRequests] = useState(saved?.sentRequests || []);
  const [messages, setMessages] = useState(
    saved?.messages || INITIAL_CHAT_MESSAGES
  );
  const [notices] = useState(INITIAL_NOTICES);
  const [partners] = useState(INITIAL_PARTNERS);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, assignments, notes, sentRequests, messages })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [user, assignments, notes, sentRequests, messages]);

  const addAssignment = (entry) => {
    const newItem = {
      id: `asg-${Date.now()}`,
      courseCode: entry.courseCode.trim() || 'GEN 101',
      courseName: entry.courseName.trim() || 'Coursework',
      title: entry.title.trim(),
      description:
        entry.description.trim() || 'Added to your Fall 2026 assignment tracker.',
      dueDate: entry.dueDate || '2026-12-23',
      status: entry.status || 'pending',
      progress: entry.status === 'completed' ? 100 : 0,
      submittedLabel:
        entry.status === 'completed' ? 'Submitted today' : undefined,
    };
    setAssignments((prev) => [newItem, ...prev]);
  };

  const toggleAssignmentComplete = (id) => {
    setAssignments((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'completed') {
          return {
            ...item,
            status: 'pending',
            progress: 50,
            submittedLabel: undefined,
          };
        }
        return {
          ...item,
          status: 'completed',
          progress: 100,
          submittedLabel: 'Submitted today',
        };
      })
    );
  };

  const addNote = (entry) => {
    const subjectMap = {
      CS: 'CS 301',
      MATH: 'MATH 240',
      BIO: 'BIO 115',
      ECON: 'ECON 202',
    };
    const newNote = {
      id: `note-${Date.now()}`,
      subject: entry.subject,
      courseCode: entry.courseCode.trim() || subjectMap[entry.subject] || 'CS 301',
      title: entry.title.trim(),
      description:
        entry.description.trim() || 'Shared study material uploaded for Fall 2026.',
      author: user.name,
      avatar: user.avatar,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      size: entry.size || '1.4 MB',
      format: entry.format || 'PDF',
      downloads: 1,
      rating: 5.0,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const incrementNoteDownload = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, downloads: note.downloads + 1 } : note
      )
    );
  };

  const sendPartnerRequest = (partnerId) => {
    setSentRequests((prev) =>
      prev.includes(partnerId) ? prev : [...prev, partnerId]
    );
  };

  const addChatMessage = (msg) => {
    setMessages((prev) => [...prev, { ...msg, id: `msg-${Date.now()}-${Math.random()}` }]);
  };

  const updateUserProfile = (patch) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const activeAssignmentCount = assignments.filter(
    (a) => a.status !== 'completed'
  ).length;
  const noticeBadgeCount = 2;

  return (
    <CampusContext.Provider
      value={{
        user,
        updateUserProfile,
        assignments,
        addAssignment,
        toggleAssignmentComplete,
        notes,
        addNote,
        incrementNoteDownload,
        partners,
        sentRequests,
        sendPartnerRequest,
        notices,
        messages,
        addChatMessage,
        activeAssignmentCount,
        noticeBadgeCount,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const ctx = useContext(CampusContext);
  if (!ctx) throw new Error('useCampus must be used inside CampusProvider');
  return ctx;
}
