"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Layout, Database, ShieldCheck } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Virtual Music Studio",
    description: "가상 악기 제어 및 실시간 오디오 처리 시스템을 갖춘 음악 스튜디오 플랫폼입니다.",
    tags: ["Unity", "C#", "AudioMixer", "MCP"],
    achievements: [
        "AudioSource 풀링 시스템을 통한 3D 오디오 성능 최적화",
        "AssetPostprocessor를 이용한 오디오 클립 임포트 자동화 (지연 시간 단축)",
        "독립적인 채널 제어를 위한 동적 AudioMixer 할당 구현"
    ],
    github: "https://github.com",
    demo: "https://demo.com",
    icon: <Layout className="w-6 h-6" />
  },
  {
    title: "TLIO EKF Manager",
    description: "IMU 데이터를 활용한 정밀 관성 항법 및 상태 추정 시스템입니다.",
    tags: ["Python", "PyTorch", "EKF", "Deep Learning"],
    achievements: [
        "채널 차원 불일치(Dimension Mismatch) 문제를 레이어 재설계를 통해 해결",
        "관측 데이터 처리를 위한 확장 칼만 필터(EKF) 통합 로직 구축",
        "실시간 추론 속도 보장을 위한 모델 연산 최적화"
    ],
    github: "https://github.com",
    demo: "https://demo.com",
    icon: <Database className="w-6 h-6" />
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <div className="h-1 w-20 bg-blue-500 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass rounded-2xl overflow-hidden group hover:border-white/20 transition-all"
          >
            <div className="p-8">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded-full border border-blue-500/20">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-3 mb-8">
                <p className="text-sm font-semibold text-white/80">핵심 성과:</p>
                <ul className="space-y-2">
                  {project.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 pt-4 border-t border-white/5">
                <a 
                  href={project.github} 
                  target="_blank"
                  className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a 
                  href={project.demo} 
                  target="_blank"
                  className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
