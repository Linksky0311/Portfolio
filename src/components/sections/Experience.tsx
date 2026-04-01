"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Trophy } from "lucide-react";

const experience = [
  {
    type: "Internship",
    title: "소프트웨어 엔지니어 인턴",
    company: "ABC 테크",
    date: "2023.07 - 2023.12",
    details: "사내 통합 관리 도구 웹 애플리케이션 프론트엔드 개발 및 성능 최적화 참여.",
    icon: <Briefcase className="w-5 h-5" />
  },
  {
    type: "Education",
    title: "컴퓨터공학 학사",
    company: "OO대학교",
    date: "2019.03 - 2024.02",
    details: "객체 지향 프로그래밍, 데이터 구조, 알고리즘, 시스템 설계 전공 기초 학습.",
    icon: <GraduationCap className="w-5 h-5" />
  },
  {
    type: "Award",
    title: "AI 융합 경진대회 대상",
    company: "과학기술정보통신부",
    date: "2023.11",
    details: "딥러닝 기반 실시간 객체 인식 모델 및 드론 제어 시스템 구축.",
    icon: <Trophy className="w-5 h-5" />
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
        <div className="h-1 w-20 bg-blue-500 rounded-full" />
      </div>

      <div className="relative border-l border-white/10 ml-6 space-y-12">
        {experience.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative pl-10"
          >
            <div className="absolute -left-[21px] top-0 w-10 h-10 bg-neutral-900 border border-white/10 rounded-full flex items-center justify-center text-blue-400">
              {item.icon}
            </div>
            
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 mb-2 block">
                {item.type}
              </span>
              <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{item.date}</span>
              </div>
              <p className="font-medium text-white/80 mb-2">{item.company}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
