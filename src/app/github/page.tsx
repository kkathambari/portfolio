"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, RefreshCw, BookOpen, Calendar, HardDrive } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { PROFILE } from "@/data/profile";
import {
  GITHUB_REPOS_SNAPSHOT,
  REPO_LANGUAGE_BREAKDOWN,
  type GitHubRepoSnapshot,
} from "@/data/github";

interface LiveProfileStats {
  public_repos: number;
  followers: number;
  following: number;
  updated_at?: string;
}

const CHART_COLORS = ["#4f46e5", "#ec4899", "#06b6d4", "#10b981", "#f59e0b"];

async function fetchGitHubSnapshot(): Promise<{
  stats?: LiveProfileStats;
  repos?: GitHubRepoSnapshot[];
}> {
  const [pRes, rRes] = await Promise.all([
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`),
  ]);

  let stats: LiveProfileStats | undefined;
  let repos: GitHubRepoSnapshot[] | undefined;

  if (pRes.ok) {
    const pData = await pRes.json();
    stats = {
      public_repos: pData.public_repos ?? 20,
      followers: pData.followers ?? 0,
      following: pData.following ?? 0,
      updated_at: pData.updated_at,
    };
  }

  if (rRes.ok) {
    const rData = await rRes.json();
    if (Array.isArray(rData) && rData.length > 0) {
      const snapshotMap = new Map(GITHUB_REPOS_SNAPSHOT.map((s) => [s.name, s]));
      repos = rData.map((r) => {
        const curated = snapshotMap.get(r.name);
        return {
          name: r.name,
          description: r.description || curated?.description || "Public repository on GitHub.",
          language: r.language,
          url: r.html_url,
          homepage: r.homepage,
          updatedAt: typeof r.updated_at === "string" ? r.updated_at.slice(0, 10) : "",
          sizeKB: r.size ?? 0,
          category: curated?.category || "Project",
        };
      });
    }
  }

  return { stats, repos };
}

export default function GitHubStatsPage() {
  const [stats, setStats] = useState<LiveProfileStats>({
    public_repos: 20,
    followers: 0,
    following: 0,
  });
  const [repos, setRepos] = useState<GitHubRepoSnapshot[]>(GITHUB_REPOS_SNAPSHOT);
  const [source, setSource] = useState<"snapshot" | "live">("snapshot");
  const [refreshing, setRefreshing] = useState(false);

  const fetchLive = async () => {
    setRefreshing(true);
    try {
      const result = await fetchGitHubSnapshot();
      if (result.stats) setStats(result.stats);
      if (result.repos) {
        setRepos(result.repos);
        setSource("live");
      }
    } catch {
      // Gracefully keep verified snapshot
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchGitHubSnapshot()
      .then((result) => {
        if (!active) return;
        if (result.stats) setStats(result.stats);
        if (result.repos) {
          setRepos(result.repos);
          setSource("live");
        }
      })
      .catch(() => {
        // Gracefully keep verified snapshot
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen py-14 md:py-22">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
              <FaGithub className="w-3.5 h-3.5" /> Open Source Activity
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              GitHub <span className="text-gradient">Repositories</span>
            </h1>
            <p className="text-slate-600 max-w-2xl">
              Live feed of{" "}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-700 font-semibold hover:text-pink-600 hover:underline"
              >
                @{PROFILE.githubUsername}
              </a>{" "}
              with verified repository snapshot fallback—zero inflated metrics.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="rounded-full glass-pill px-3.5 py-2 text-xs font-mono text-slate-600">
              Data:{" "}
              <strong className={source === "live" ? "text-emerald-700" : "text-indigo-700"}>
                {source === "live" ? "Live GitHub API" : "Verified Snapshot"}
              </strong>
            </span>
            <button
              onClick={fetchLive}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl btn-vibrant px-4 py-2 text-xs font-semibold disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Summary & Language Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="glass-card glass-hover rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Public Repos</span>
              <span className="text-4xl font-extrabold font-mono text-gradient mt-3">{stats.public_repos}</span>
              <span className="text-[11px] font-semibold text-emerald-700 mt-1">Original repositories</span>
            </div>
            <div className="glass-card glass-hover rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Primary</span>
              <span className="text-3xl font-extrabold font-mono text-indigo-700 mt-3">Python</span>
              <span className="text-[11px] text-slate-600 mt-1">14 of 20 repos</span>
            </div>
            <div className="glass-card glass-hover rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Followers</span>
              <span className="text-4xl font-extrabold font-mono text-slate-900 mt-3">{stats.followers}</span>
              <span className="text-[11px] text-slate-600 mt-1">GitHub profile</span>
            </div>
            <div className="glass-card glass-hover rounded-3xl p-6 flex flex-col justify-between">
              <span className="text-xs font-mono font-bold uppercase text-slate-500">Active Since</span>
              <span className="text-2xl font-extrabold font-mono text-pink-600 mt-3">Nov 2023</span>
              <span className="text-[11px] text-slate-600 mt-1">Consistent shipping</span>
            </div>
          </div>

          <div className="lg:col-span-7 glass-card-strong rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-extrabold text-slate-900">Repository Languages (20 Public Repos)</h2>
              <span className="text-xs font-mono font-semibold text-indigo-600">Verified breakdown</span>
            </div>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REPO_LANGUAGE_BREAKDOWN} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" stroke="#475569" tick={{ fontSize: 11 }} allowDecimals={false} />
                  <YAxis type="category" dataKey="name" stroke="#334155" tick={{ fontSize: 12, fontWeight: 600 }} width={90} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255,255,255,0.95)",
                      borderColor: "rgba(99,102,241,0.25)",
                      borderRadius: "12px",
                      fontSize: "12px",
                      color: "#0f172a",
                    }}
                  />
                  <Bar dataKey="count" name="Repositories" radius={[0, 8, 8, 0]}>
                    {REPO_LANGUAGE_BREAKDOWN.map((entry, idx) => (
                      <Cell key={entry.name} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Repositories Grid */}
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6">All Highlighted Repositories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
              className="group glass-card glass-hover rounded-2xl p-5 flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-2 mb-2.5 relative z-10">
                <div className="flex items-center gap-2 min-w-0">
                  <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                  <h3 className="font-bold text-slate-900 truncate group-hover:text-indigo-700 transition-colors">
                    {repo.name}
                  </h3>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-pink-500 shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-grow line-clamp-3 relative z-10">
                {repo.description}
              </p>

              <div className="pt-3 border-t border-indigo-900/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-slate-600 relative z-10">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500" />
                    {repo.language}
                  </span>
                )}
                {repo.updatedAt && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-indigo-500" /> {repo.updatedAt}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <HardDrive className="w-3 h-3 text-pink-500" />{" "}
                  {repo.sizeKB >= 1024
                    ? `${(repo.sizeKB / 1024).toFixed(1)} MB`
                    : `${repo.sizeKB} KB`}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
