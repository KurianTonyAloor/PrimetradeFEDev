"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// --- Type Definitions ---
interface User {
  name: string;
  email: string;
}

interface Note {
  _id: string;
  title: string;
  content: string;
}

export default function DashboardPage() {
  // --- State Hooks ---
  // User state (from your existing code)
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  
  // New state for Notes
  const [notes, setNotes] = useState<Note[]>([]);
  const [loadingNotes, setLoadingNotes] = useState(true);
  
  // New state for the "Create Note" form
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");

  // New state for the "Edit Note" modal
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // General state
  const [error, setError] = useState("");
  const router = useRouter();

  // --- Helper Function ---
  const getToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  };

  // --- Data Fetching Hooks ---
  
  // Effect for fetching user data (your existing code, slightly modified)
  useEffect(() => {
    const fetchUserData = async () => {
      const token = getToken();
      if (!token) {
        router.push("/login");
        return;
      }
      try {
        const res = await fetch("http://localhost:5000/api/dashboard/me", {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error(err);
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoadingUser(false);
      }
    };
    fetchUserData();
  }, [router]);

  // New effect for fetching notes
  useEffect(() => {
    fetchNotes();
  }, []);

  // --- API Functions for Notes ---

  const fetchNotes = async () => {
    setLoadingNotes(true);
    const token = getToken();
    if (!token) return; // Auth check is handled by user fetch

    try {
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "GET",
        headers: { "Authorization": `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch notes");
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch notes");
    } finally {
      setLoadingNotes(false);
    }
  };

  const handleCreateNote = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!newNoteTitle || !newNoteContent) {
      setError("Please fill in all fields.");
      return;
    }

    const token = getToken();
    try {
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ title: newNoteTitle, content: newNoteContent }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to create note");
      }
      // Reset form and refresh notes list
      setNewNoteTitle("");
      setNewNoteContent("");
      fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create note");
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    // Note: A real app should have a confirmation modal here
    // Bypassing for simplicity as requested.
    setError("");
    const token = getToken();
    try {
      const res = await fetch(`http://localhost:5000/api/notes/${noteId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete note");
      }
      // Refresh notes list by filtering out the deleted note
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== noteId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete note");
    }
  };

  const handleUpdateNote = async (noteId: string, title: string, content: string) => {
    setError("");
    const token = getToken();
    try {
      const res = await fetch(`http://localhost:5000/api/notes/${noteId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update note");
      }
      // Close modal and refresh notes list
      setSelectedNote(null);
      fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update note");
    }
  };

  // --- Render ---
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="space-y-8"
      >
        <h1 className="text-4xl font-bold text-gray-900">
          Dashboard
        </h1>
        
        {/* --- User Info Card (Existing) --- */}
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            User Information
          </h3>
          {loadingUser || !user ? (
            <div className="space-y-4">
              <div className="h-5 bg-gray-200 rounded-full w-3/4 animate-pulse"></div>
              <div className="h-5 bg-gray-200 rounded-full w-1/2 animate-pulse"></div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-gray-500">Full Name</p>
                <p className="text-lg font-semibold text-gray-900">{user.name}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Email Address</p>
                <p className="text-lg font-semibold text-gray-900">{user.email}</p>
              </div>
            </div>
          )}
        </div>

        {/* --- Notes Section (New) --- */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">My Notes</h2>
          
          {/* Create Note Form */}
          <form onSubmit={handleCreateNote} className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl space-y-4">
            <h3 className="text-2xl font-semibold text-gray-800">Create New Note</h3>
            <div>
              <label htmlFor="newNoteTitle" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                id="newNoteTitle"
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>
            <div>
              <label htmlFor="newNoteContent" className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                id="newNoteContent"
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                rows={3}
                className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
            </div>

            {error && (
              <div className="text-center text-red-600 p-3 bg-red-100 border border-red-300 rounded-lg">
                {error}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 px-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-200"
            >
              Create Note
            </motion.button>
          </form>

          {/* Notes List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingNotes ? (
              <p className="text-gray-500">Loading notes...</p>
            ) : notes.length === 0 ? (
              <p className="text-gray-500 col-span-full">You haven't created any notes yet.</p>
            ) : (
              notes.map((note) => (
                <motion.div
                  key={note._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">{note.title}</h4>
                    <p className="text-gray-700 mb-4 whitespace-pre-wrap">{note.content}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedNote(note)}
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note._id)}
                      className="text-sm font-medium text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </motion.div>

      {/* --- Edit Note Modal --- */}
      <AnimatePresence>
        {selectedNote && (
          <EditNoteModal
            note={selectedNote}
            onClose={() => setSelectedNote(null)}
            onUpdate={handleUpdateNote}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// --- Edit Note Modal Component ---
// (Defined in the same file for simplicity)

interface EditNoteModalProps {
  note: Note;
  onClose: () => void;
  onUpdate: (noteId: string, title: string, content: string) => void;
}

function EditNoteModal({ note, onClose, onUpdate }: EditNoteModalProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onUpdate(note._id, title, content);
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      onClick={onClose} // Close modal on backdrop click
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -50, opacity: 0 }}
        className="bg-white w-full max-w-lg p-8 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal on content click
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-2xl font-semibold text-gray-800">Edit Note</h3>
          <div>
            <label htmlFor="editNoteTitle" className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              id="editNoteTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            />
          </div>
          <div>
            <label htmlFor="editNoteContent" className="block text-sm font-medium text-gray-700">Content</label>
            <textarea
              id="editNoteContent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            />
          </div>
          <div className="flex justify-end space-x-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onClose}
              className="py-2 px-4 text-lg font-semibold text-gray-700 bg-gray-100 rounded-lg shadow-md hover:bg-gray-200 transition-colors"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="py-2 px-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}