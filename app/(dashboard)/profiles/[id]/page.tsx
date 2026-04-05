"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Pencil, Check, X, Briefcase, MapPin, Mail, Phone,
  ExternalLink, Globe, Plus, Trash2, Loader2, AlertCircle, Save
} from "lucide-react";
import { motion } from "framer-motion";
import type { BusinessProfileData } from "@/types";

// --- Inline Editable Field ---
function EditableField({
  label,
  value,
  onSave,
  multiline = false,
  icon,
}: {
  label: string;
  value: string | null | undefined;
  onSave: (val: string) => Promise<void>;
  multiline?: boolean;
  icon?: React.ReactNode;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? "");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
    setEditing(false);
  }

  function handleCancel() {
    setDraft(value ?? "");
    setEditing(false);
  }

  return (
    <div className="group">
      <div className="flex items-center gap-2 mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {icon}
        {label}
      </div>
      {editing ? (
        <div className="space-y-2">
          {multiline ? (
            <textarea
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={4}
              className="w-full bg-background border border-primary/50 rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none text-sm"
            />
          ) : (
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full bg-background border border-primary/50 rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
          )}
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
              {saving ? "Saving…" : "Save"}
            </button>
            <button
              onClick={handleCancel}
              className="text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors border border-border"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-2">
          <p className={`flex-1 text-sm ${value ? "text-foreground" : "text-muted-foreground italic"}`}>
            {value ?? "Not specified"}
          </p>
          <button
            onClick={() => { setDraft(value ?? ""); setEditing(true); }}
            className="text-muted-foreground hover:text-primary p-1 rounded opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// --- Services Editor ---
function ServicesEditor({ services, onSave }: { services: string[]; onSave: (s: string[]) => Promise<void> }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string[]>(services);
  const [newItem, setNewItem] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
    setEditing(false);
  }

  function addItem() {
    if (newItem.trim()) {
      setDraft((prev) => [...prev, newItem.trim()]);
      setNewItem("");
    }
  }

  function removeItem(i: number) {
    setDraft((prev) => prev.filter((_, idx) => idx !== i));
  }

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Services</span>
        {!editing && (
          <button onClick={() => setEditing(true)} className="text-muted-foreground hover:text-primary p-1 opacity-0 group-hover:opacity-100 transition-all rounded">
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {editing ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {draft.map((s, i) => (
              <span key={i} className="bg-muted text-foreground px-3 py-1 rounded-full text-sm flex items-center gap-1.5">
                {s}
                <button onClick={() => removeItem(i)} className="text-muted-foreground hover:text-danger transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addItem())}
              placeholder="Add service…"
              className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            <button onClick={addItem} className="bg-muted hover:bg-border px-3 py-2 rounded-lg text-sm transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} disabled={saving}
              className="bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 hover:bg-primary-hover disabled:opacity-60 transition-colors">
              {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
              {saving ? "Saving…" : "Save"}
            </button>
            <button onClick={() => { setDraft(services); setEditing(false); }}
              className="text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-md text-xs font-semibold border border-border flex items-center gap-1 transition-colors">
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {services.length > 0 ? services.map((s) => (
            <span key={s} className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-sm font-medium">
              {s}
            </span>
          )) : <p className="text-sm text-muted-foreground italic">No services listed</p>}
        </div>
      )}
    </div>
  );
}

// --- Main Profile Detail Page ---
export default function ProfileDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [profile, setProfile] = useState<BusinessProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/profiles/${id}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Profile not found");
      setProfile(json.profile);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  async function patch(updates: Partial<BusinessProfileData>) {
    const res = await fetch(`/api/profiles/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    const json = await res.json();
    if (res.ok) setProfile(json.profile);
  }

  async function handleDelete() {
    setDeleting(true);
    await fetch(`/api/profiles/${id}`, { method: "DELETE" });
    router.push("/profiles");
  }

  if (loading) {
    return (
      <div className="p-8 max-w-4xl mx-auto space-y-6 animate-pulse">
        <div className="h-6 bg-muted rounded-full w-24 mb-8" />
        <div className="h-10 bg-muted rounded-full w-64" />
        <div className="h-4 bg-muted rounded-full w-48" />
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          {[1,2,3,4].map((i) => <div key={i} className="h-32 bg-muted rounded-2xl" />)}
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-danger/10 border border-danger/30 rounded-xl p-6 flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-danger mb-1">Profile not found</h3>
            <p className="text-sm text-muted-foreground">{error}</p>
            <Link href="/profiles" className="text-primary text-sm hover:underline mt-2 inline-block">
              ← Back to profiles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Back + Delete */}
      <div className="flex items-center justify-between mb-8">
        <Link href="/profiles" className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Profiles
        </Link>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-danger transition-colors border border-border hover:border-danger/50 px-3 py-1.5 rounded-lg"
        >
          {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
          {deleting ? "Deleting…" : "Delete Profile"}
        </button>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
        {/* Header */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="flex items-start gap-4 flex-wrap mb-6">
            <div className="flex-1 min-w-0">
              <div className="group flex items-start gap-2 mb-3">
                <h1 className="text-3xl font-bold text-foreground">{profile.name}</h1>
                <button
                  onClick={() => {
                    const n = prompt("Edit name:", profile.name);
                    if (n && n.trim()) patch({ name: n.trim() });
                  }}
                  className="text-muted-foreground hover:text-primary p-1 rounded mt-1 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {profile.industry && <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" />{profile.industry}</span>}
                {profile.location && <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{profile.location}</span>}
                <a href={profile.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-primary hover:underline">
                  <Globe className="w-4 h-4" />{profile.url}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
              <Save className="w-3.5 h-3.5" />
              Updated {new Date(profile.updatedAt).toLocaleDateString()}
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <EditableField
              label="Description"
              value={profile.description}
              multiline
              onSave={(val) => patch({ description: val })}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Core Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Company Info</h2>
            <EditableField label="Industry" icon={<Briefcase className="w-3.5 h-3.5" />} value={profile.industry} onSave={(val) => patch({ industry: val })} />
            <EditableField label="Location" icon={<MapPin className="w-3.5 h-3.5" />} value={profile.location} onSave={(val) => patch({ location: val })} />
          </div>

          {/* Contact Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Contact</h2>
            <EditableField label="Email" icon={<Mail className="w-3.5 h-3.5" />} value={profile.contactInfo?.email} onSave={(val) => patch({ contactInfo: { ...profile.contactInfo, email: val } })} />
            <EditableField label="Phone" icon={<Phone className="w-3.5 h-3.5" />} value={profile.contactInfo?.phone} onSave={(val) => patch({ contactInfo: { ...profile.contactInfo, phone: val } })} />
            <EditableField label="Address" icon={<MapPin className="w-3.5 h-3.5" />} value={profile.contactInfo?.address} onSave={(val) => patch({ contactInfo: { ...profile.contactInfo, address: val } })} />
            {profile.contactInfo?.socialLinks?.length > 0 && (
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Social Links
                </div>
                <div className="space-y-1">
                  {profile.contactInfo.socialLinks.map((link) => (
                    <a key={link} href={link} target="_blank" rel="noopener noreferrer"
                      className="block text-sm text-primary hover:underline truncate">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Services */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <ServicesEditor
            services={profile.services}
            onSave={(services) => patch({ services })}
          />
        </div>

        {/* Meta */}
        <div className="text-xs text-muted-foreground text-right">
          Created {new Date(profile.createdAt).toLocaleString()}
        </div>
      </motion.div>
    </div>
  );
}
