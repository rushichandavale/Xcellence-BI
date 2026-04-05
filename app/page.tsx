"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Globe, Search, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 flex items-center justify-between border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md flex items-center justify-center">
            <BarChart3 className="w-5 h-5" />
          </div>
          Xcellence BI
        </div>
        <div className="flex gap-4 items-center font-medium">
          <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors">
            Log in
          </Link>
          <Link
            href="/register"
            className="bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2 rounded-md transition-colors"
          >
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 px-6 md:py-32 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              <Zap className="w-4 h-4" />
              Powered by Gemini 2.0
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-balance">
              Instant Intelligence on Any Business
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance">
              Look up any company by URL. We extract services, contacts, and industry insights in seconds using advanced AI grounding.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-foreground hover:bg-background text-background hover:text-foreground px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 border border-transparent hover:border-foreground"
              >
                Start for free <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-6 bg-card border-y border-border">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <div className="mb-16 text-center max-w-2xl">
              <h2 className="text-3xl font-bold mb-4">Everything you need to know</h2>
              <p className="text-muted-foreground text-lg">
                Our platform uses the latest AI to perform deep research on any domain, giving you actionable data in a beautifully organized dashboard.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 w-full">
              <FeatureCard
                icon={<Globe className="w-8 h-8 text-primary" />}
                title="Google Search Grounding"
                description="Leverage live web search to get the most up-to-date and accurate information about any business, straight from the source."
                delay={0.1}
              />
              <FeatureCard
                icon={<Search className="w-8 h-8 text-accent" />}
                title="Deep URL Enrichment"
                description="Automatically extract names, industries, locations, services, and contact info from just a domain name."
                delay={0.2}
              />
              <FeatureCard
                icon={<BarChart3 className="w-8 h-8 text-success" />}
                title="Manage Profiles"
                description="Save generated profiles to your dashboard. Inline edit and manage your lightweight CRM data seamlessly."
                delay={0.3}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="py-12 px-6 bg-background border-t border-border text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-lg text-foreground">
            <div className="bg-muted p-1.5 rounded-md flex items-center justify-center">
               <BarChart3 className="w-4 h-4 text-primary" />
            </div>
            Xcellence BI
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Virtual Xcellence. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  delay
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-background p-8 rounded-2xl border border-border hover:border-primary/50 transition-colors group flex flex-col items-start text-left"
    >
      <div className="bg-muted w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
