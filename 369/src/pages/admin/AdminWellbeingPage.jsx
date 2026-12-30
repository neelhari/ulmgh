import React, { useEffect, useState } from 'react';
import { Leaf, Plus, Pencil, Trash2, ExternalLink, Video, Clock, Eye, EyeOff, X } from 'lucide-react';
import { toast } from 'react-toastify';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api';

const EMPTY_FORM = {
  title: '',
  duration: '10 Min',
  description: '',
  video_url: '',
  display_order: 0,
  is_active: true,
};

export function AdminWellbeingPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BACKEND_URL}/admin/wellbeing`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setSessions(data.sessions || []);
    } catch {
      toast.error('Failed to load Well-being sessions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.video_url.trim()) {
      return toast.error('Title and Video URL are required');
    }
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const url = editingId
        ? `${BACKEND_URL}/admin/wellbeing/${editingId}`
        : `${BACKEND_URL}/admin/wellbeing`;
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save session');

      toast.success(editingId ? 'Well-being session updated' : 'Well-being session added');
      setForm(EMPTY_FORM);
      setEditingId(null);
      fetchSessions();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (s) => {
    setEditingId(s.id);
    setForm({
      title: s.title || '',
      duration: s.duration || '10 Min',
      description: s.description || '',
      video_url: s.video_url || '',
      display_order: s.display_order ?? 0,
      is_active: s.is_active !== false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleActive = async (s) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BACKEND_URL}/admin/wellbeing/${s.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...s, is_active: !s.is_active }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      toast.success(s.is_active ? 'Session hidden from Well-being page' : 'Session published');
      fetchSessions();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this Well-being video session?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${BACKEND_URL}/admin/wellbeing/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete session');
      toast.success('Session deleted');
      fetchSessions();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Leaf className="w-6 h-6 text-teal-600" />
            Well-being &amp; Meditation Videos
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Add and manage guided meditation videos, links, and descriptions shown on the Well-being page.
          </p>
        </div>
        <a
          href="/meditation"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-teal-200 bg-teal-50 text-teal-700 font-semibold text-sm hover:bg-teal-100 transition-colors w-fit"
        >
          Preview Well-being Page <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Add / Edit Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
            {editingId ? <Pencil className="w-4 h-4 text-[#fe6603]" /> : <Plus className="w-4 h-4 text-[#fe6603]" />}
            {editingId ? 'Edit Well-being Session' : 'Add New Well-being Session'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-gray-800"
            >
              <X className="w-4 h-4" /> Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Session Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. Quick Refresh — Morning Guided Relaxation"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Duration *</label>
            <input
              type="text"
              value={form.duration}
              onChange={(e) => setForm(prev => ({ ...prev, duration: e.target.value }))}
              placeholder="e.g. 10 Min"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Video or MP3 Audio Link (YouTube, Vimeo, MP4, or MP3 URL) *</label>
            <input
              type="url"
              value={form.video_url}
              onChange={(e) => setForm(prev => ({ ...prev, video_url: e.target.value }))}
              placeholder="https://www.youtube.com/watch?v=... or https://.../meditation.mp3"
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Display Order</label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => setForm(prev => ({ ...prev, display_order: Number(e.target.value) || 0 }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Describe this meditation or relaxation session..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-teal-600"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm(prev => ({ ...prev, is_active: e.target.checked }))}
              className="rounded text-teal-600 focus:ring-teal-600 h-4 w-4"
            />
            Published (visible on Well-being page)
          </label>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm disabled:opacity-50"
          >
            {saving ? 'Saving...' : editingId ? 'Update Session' : 'Add Session'}
          </button>
        </div>
      </form>

      {/* Sessions List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900 text-base">Configured Well-being Sessions ({sessions.length})</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Loading sessions...</div>
        ) : sessions.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            No Well-being video sessions added yet. Add your first session above!
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {sessions.map((s) => (
              <div key={s.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                      <Clock className="w-3 h-3" /> {s.duration}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${s.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {s.is_active ? 'Published' : 'Hidden'}
                    </span>
                    <span className="text-xs text-gray-400">Order: {s.display_order}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-base">{s.title}</h3>
                  {s.description && <p className="text-sm text-gray-600 line-clamp-2">{s.description}</p>}
                  <a
                    href={s.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#fe6603] hover:underline break-all"
                  >
                    <Video className="w-3.5 h-3.5 shrink-0" /> {s.video_url} <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(s)}
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                    title={s.is_active ? 'Hide session' : 'Publish session'}
                  >
                    {s.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEdit(s)}
                    className="p-2 rounded-lg border border-gray-200 text-blue-600 hover:bg-blue-50"
                    title="Edit session"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(s.id)}
                    className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    title="Delete session"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
