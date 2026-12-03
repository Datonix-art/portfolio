"use client";

import { useState } from "react";
import Link from "next/link";
import { Category, Project } from "@/lib/data";

interface ProjectShowcaseProps {
    projects: Project[];
}

const CATEGORIES: ("all" | Category)[] = ["all", "security", "ai", "web"]

export default function ProjectShowcase({projects}: ProjectShowcaseProps) {
    const [selectedCategory, setSelectedCategory] = useState<"all" | Category>("all");

    const filteredProjects = selectedCategory === "all" ? projects : projects.filter((project) => project.category == selectedCategory);

    return (
        <section className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div className="flex gap-2">
                {CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all ${
                        isActive
                            ? "bg-emerald-400 text-zinc-950 font-semibold"
                            : "border border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                        }`}
                    >
                        {cat}
                    </button>
                    );
                })}
                </div>
                <span className="font-mono text-xs text-zinc-500">
                SHOWING {filteredProjects.length} / {projects.length} ARCHIVES
                </span>
            </div>

            {/* Dossier Cards Grid */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
                {filteredProjects.map((project, index) => (
                <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group relative flex flex-col justify-between border border-zinc-800 bg-zinc-900/40 p-6 transition-all hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-zinc-900/80"
                >
                    {/* Top Metadata Row */}
                    <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                        <span>0{index + 1} // {project.category.toUpperCase()}</span>
                        <div className="flex items-center gap-2">
                        {project.featured && (
                            <span className="border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
                            FEATURED
                            </span>
                        )}
                        <span>{project.year}</span>
                        </div>
                    </div>

                    <h2 className="mt-4 text-xl font-semibold tracking-tight text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {project.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {project.summary}
                    </p>
                    </div>

                    {/* Bottom Tech Stack Tags */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-zinc-800/80">
                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="bg-zinc-800/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                            {tag}
                        </span>
                        ))}
                    </div>
                    <span className="font-mono text-xs text-emerald-400 opacity-0 transition-opacity group-hover:opacity-100">
                        INSPECT →
                    </span>
                    </div>
                </Link>
                ))}
            </div>
        </section>
    )
}
