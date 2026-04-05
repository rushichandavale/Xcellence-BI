"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Trash2, ExternalLink, Search, BookOpen, Loader2, AlertCircle } from "lucide-react";
import type { BusinessProfileData } from "@/types";

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<BusinessProfileData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function fetchProfiles() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/profiles");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to load profiles");
      setProfiles(json.profiles);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDeletingId(id);
    try {
      await fetch(`/api/profiles/${id}`, { method: "DELETE" });
      setProfiles((prev) => prev.filter((p) => p._id !== id));
    } catch {
      // silent fail, refresh might fix it
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = profiles.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.industry?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold mb-1">Saved Profiles</h1>
          <p className="text-muted-foreground">
            {profiles.length} {profiles.length === 1 ? "profile" : "profiles"} saved
          </p>
        </div>
        <Link
          href="/lookup"
          className="bg-primary hover:bg-primary-hover text-primary-foreground px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors text-sm"
        >
          <Search className="w-4 h-4" /> New Lookup
        </Link>
      </div>

      {/* Search */}
      {profiles.length > 0 && (
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name, industry, or location…"
            className="w-full bg-card border border-border rounded-xl pl-11 pr-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6 space-y-4 animate-pulse">
              <div className="h-5 bg-muted rounded-full w-3/4" />
              <div className="h-4 bg-muted rounded-full w-1/2" />
              <div className="h-4 bg-muted rounded-full w-2/3" />
              <div className="flex gap-2 mt-4">
                <div className="h-6 bg-muted rounded-full w-16" />
                <div className="h-6 bg-muted rounded-full w-20" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-danger/10 border border-danger/30 rounded-xl p-6 flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-danger mb-1">Failed to load profiles</h3>
            <p className="text-sm text-muted-foreground">{error}</p>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && profiles.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <div className="bg-muted w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
            <BookOpen className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-2">No profiles yet</h2>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Start by looking up a business URL. Save the enriched profile to see it here.
          </p>
          <Link
            href="/lookup"
            className="bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" /> Start a Lookup
          </Link>
        </div>
      )}

      {/* No results from filter */}
      {!loading && !error && profiles.length > 0 && filtered.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <p>No profiles match &ldquo;{searchQuery}&rdquo;</p>
        </div>
      )}

      {/* Profile Grid */}
      {!loading && !error && filtered.length > 0 && (
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((profile) => (
              <motion.div
                key={profile._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={`/profiles/${profile._id}`}
                  className="group bg-card border border-border rounded-2xl p-6 flex flex-col gap-3 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all h-full block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
                      {profile.name}
                    </h2>
                    <button
                      id={`delete-profile-${profile._id}`}
                      onClick={(e) => handleDelete(profile._id, e)}
                      disabled={deletingId === profile._id}
                      className="text-muted-foreground hover:text-danger transition-colors p-1 rounded flex-shrink-0 opacity-0 group-hover:opacity-100"
                    >
                      {deletingId === profile._id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    {profile.industry && (
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> {profile.industry}
                      </span>
                    )}
                    {profile.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {profile.location}
                      </span>
                    )}
                  </div>

                  {profile.description && (
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {profile.description}
                    </p>
                  )}

                  {profile.services.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-border">
                      {profile.services.slice(0, 3).map((s) => (
                        <span key={s} className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full border border-primary/20">
                          {s}
                        </span>
                      ))}
                      {profile.services.length > 3 && (
                        <span className="text-xs text-muted-foreground py-0.5">
                          +{profile.services.length - 3} more
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                    <ExternalLink className="w-3 h-3" />
                    <span className="truncate">{profile.url}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
