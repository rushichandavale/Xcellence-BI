"use client";

import { useState } from "react";
import { Search, Loader2, Globe, MapPin, Briefcase, Mail, Phone, ExternalLink, Save, AlertCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BusinessData {
  name: string;
  industry?: string | null;
  location?: string | null;
  description?: string | null;
  services: string[];
  contactInfo: {
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    socialLinks: string[];
  };
}

type Status = "idle" | "loading" | "success" | "error";

export default function LookupPage() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<BusinessData | null>(null);
  const [lookupUrl, setLookupUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  function validateUrl(val: string): boolean {
    try {
      new URL(val.startsWith("http") ? val : `https://${val}`);
      return true;
    } catch {
      return false;
    }
  }

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    setUrlError(null);
    const fullUrl = url.startsWith("http") ? url : `https://${url}`;
    if (!validateUrl(fullUrl)) {
      setUrlError("Please enter a valid URL (e.g. stripe.com)");
      return;
    }
    setStatus("loading");
    setData(null);
    setLookupUrl(fullUrl);
    setSaveStatus("idle");

    try {
      const res = await fetch("/api/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: fullUrl }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to enrich");
      setData(json.data);
      setStatus("success");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "An unexpected error occurred.");
      setStatus("error");
    }
  }

  async function handleSave() {
    if (!data) return;
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, url: lookupUrl }),
      });
      if (!res.ok) throw new Error("Save failed");
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Business Lookup</h1>
        <p className="text-muted-foreground">Enter any company URL to generate an AI-powered intelligence report.</p>
      </div>

      {/* URL Input */}
      <form onSubmit={handleLookup} className="mb-10">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              id="lookup-url-input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="stripe.com or https://notion.so"
              className="w-full bg-card border border-border rounded-xl pl-12 pr-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-base"
            />
          </div>
          <button
            id="lookup-submit"
            type="submit"
            disabled={status === "loading" || !url.trim()}
            className="bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {status === "loading" ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Researching…</>
            ) : (
              <><Search className="w-5 h-5" /> Enrich Profile</>
            )}
          </button>
        </div>
        {urlError && <p className="text-danger text-sm mt-2 ml-1">{urlError}</p>}
      </form>

      {/* Loading Skeleton */}
      <AnimatePresence>
        {status === "loading" && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {[100, 60, 80, 40].map((w, i) => (
              <div key={i} className="h-5 bg-muted rounded-full animate-pulse" style={{ width: `${w}%` }} />
            ))}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[1,2,3,4].map((i) => (
                <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
              ))}
            </div>
          </motion.div>
        )}

        {/* Error State */}
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-danger/10 border border-danger/30 rounded-xl p-6 flex items-start gap-4"
          >
            <AlertCircle className="w-6 h-6 text-danger flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-danger mb-1">Enrichment failed</h3>
              <p className="text-sm text-muted-foreground">{errorMsg}</p>
            </div>
          </motion.div>
        )}

        {/* Results */}
        {status === "success" && data && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Header Card */}
            <div className="bg-card border border-border rounded-2xl p-7">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-2xl font-bold mb-1">{data.name}</h2>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    {data.industry && (
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4" /> {data.industry}
                      </span>
                    )}
                    {data.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" /> {data.location}
                      </span>
                    )}
                    <a href={lookupUrl} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-primary hover:underline">
                      <ExternalLink className="w-4 h-4" /> {lookupUrl}
                    </a>
                  </div>
                </div>
                <button
                  id="save-profile-btn"
                  onClick={handleSave}
                  disabled={saveStatus === "saving" || saveStatus === "saved"}
                  className="bg-primary hover:bg-primary-hover text-primary-foreground px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed text-sm whitespace-nowrap"
                >
                  {saveStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saveStatus === "saved" && <CheckCircle className="w-4 h-4" />}
                  {saveStatus === "idle" && <Save className="w-4 h-4" />}
                  {saveStatus === "saved" ? "Saved!" : saveStatus === "saving" ? "Saving…" : "Save Profile"}
                </button>
              </div>

              {data.description && (
                <p className="mt-5 text-muted-foreground leading-relaxed border-t border-border pt-5">
                  {data.description}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Services */}
              {data.services.length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Services</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.services.map((s) => (
                      <span key={s} className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-sm font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Contact</h3>
                <div className="space-y-3 text-sm">
                  {data.contactInfo.email && (
                    <div className="flex items-center gap-2 text-foreground">
                      <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <a href={`mailto:${data.contactInfo.email}`} className="hover:text-primary transition-colors truncate">
                        {data.contactInfo.email}
                      </a>
                    </div>
                  )}
                  {data.contactInfo.phone && (
                    <div className="flex items-center gap-2 text-foreground">
                      <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span>{data.contactInfo.phone}</span>
                    </div>
                  )}
                  {data.contactInfo.address && (
                    <div className="flex items-center gap-2 text-foreground">
                      <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span>{data.contactInfo.address}</span>
                    </div>
                  )}
                  {data.contactInfo.socialLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {data.contactInfo.socialLinks.map((link) => (
                        <a key={link} href={link} target="_blank" rel="noopener noreferrer"
                          className="text-primary hover:underline text-xs flex items-center gap-1">
                          <ExternalLink className="w-3 h-3" />
                          {new URL(link).hostname.replace("www.", "")}
                        </a>
                      ))}
                    </div>
                  )}
                  {!data.contactInfo.email && !data.contactInfo.phone && !data.contactInfo.address && data.contactInfo.socialLinks.length === 0 && (
                    <p className="text-muted-foreground">No contact information found.</p>
                  )}
                </div>
              </div>
            </div>
            {saveStatus === "error" && (
              <p className="text-danger text-sm">Failed to save profile. Please try again.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
