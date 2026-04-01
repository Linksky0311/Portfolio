"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Layout, Database, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    title: "Virtual Music Studio",
    description: "가상 악기 제어 및 실시간 오디오 처리 시스템을 갖춘 음악 스튜디오 플랫폼입니다.",
    tags: ["Unity", "C#", "Audio Engineering", "Pooling System"],
    image: "/projects/music_studio.png",
    link: "https://example.com/music-studio",
    github: "https://github.com",
    icon: <Layout className="w-5 h-5 text-blue-500" />
  },
  {
    title: "IMU를 통한 실내 위치 추정 시스템",
    description: "IMU 데이터를 활용한 정밀 관성 항법 및 상태 추정 시스템입니다.",
    tags: ["TLIO", "Classification", "EKF", "1-D ResNet"],
    image: "/projects/ekf_manager.png",
    link: "https://example.com/ekf-manager",
    github: "https://github.com",
    icon: <Database className="w-5 h-5 text-purple-500" />
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding max-w-7xl mx-auto bg-background text-foreground transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Projects</h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} project={project} idx={idx} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, idx }: { project: typeof projects[0], idx: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative glass rounded-3xl overflow-hidden border border-border/50 hover:border-blue-500/50 transition-all duration-500 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.a
              href={project.link}
              target="_blank"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-blue-600/80 backdrop-blur-sm flex flex-col items-center justify-center text-white cursor-pointer"
            >
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md border border-white/30">
                  <ArrowUpRight className="w-8 h-8" />
                </div>
                <span className="text-xl font-bold">사이트로 이동할까요?</span>
                <span className="text-sm opacity-80 underline underline-offset-4">Click to view project</span>
              </motion.div>
            </motion.a>
          )}
        </AnimatePresence>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-background/50 border border-border">
            {project.icon}
          </div>
          <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
        </div>

        <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-muted text-foreground/70 text-xs font-semibold rounded-full border border-border">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
