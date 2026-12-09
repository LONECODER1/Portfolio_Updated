"use client";

import React from "react";
import Link from "next/link";
import { Container, Section } from "@/components/craft";
import { Badge } from "@/components/ui/badge";
import { TechBadge } from "@/components/tech-badge";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowLeft } from "lucide-react";
import { experienceData } from "@/constants";

export default function ExperiencePage() {
  return (
    <Section className="min-h-screen bg-[#030a06] text-white selection:bg-emerald-900 selection:text-white">
      <Container className="max-w-4xl mx-auto px-6 py-8 sm:py-16">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-mono text-sm mb-8 transition-colors p-2 rounded-lg bg-emerald-950/40 border border-emerald-900/50 hover:bg-emerald-900/30"
        >
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight text-emerald-50 font-mono">Work Experience</h1>
          <p className="text-emerald-700 text-lg font-mono">
            My work experiences across different companies and roles.
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-20">
          {experienceData.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {/* Top Row: Company & Title & Status & Date */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-extrabold text-white tracking-tight">{exp.company}</span>
                    {exp.type === "Working" && (
                      <Badge className="bg-zinc-950 border border-emerald-500/50 text-emerald-400 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                        Working
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-zinc-400 font-medium">
                    <span className="text-zinc-200">{exp.title}</span>
                    {exp.location && (
                      <div className="flex items-center gap-1.5 text-sm">
                        <MapPin size={14} className="text-zinc-500" />
                        {exp.location}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-1 text-zinc-500 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{exp.duration}</span>
                  </div>
                </div>
              </div>

              {/* Technologies Section */}
              <div className="mb-8">
                <h4 className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Technologies & Tools</h4>
                <div className="flex flex-wrap gap-3">
                  {exp.technologies.map((tech) => (
                    <TechBadge key={tech} tech={tech} />
                  ))}
                </div>
              </div>

              {/* Description Section */}
              <div>
                <h4 className="text-[13px] font-bold text-zinc-500 uppercase tracking-widest mb-4">What I&apos;ve done</h4>
                <ul className="space-y-4">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-sm bg-zinc-700 group-hover:bg-zinc-500 transition-colors shrink-0"></span>
                      <p className="text-zinc-300 leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Separator */}
              {i !== experienceData.length - 1 && (
                <div className="absolute -bottom-10 left-0 right-0 h-px bg-zinc-900"></div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}