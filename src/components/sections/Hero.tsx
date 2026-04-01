"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, GraduationCap, Shield, User, ExternalLink, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const personalInfo = [
    { icon: <Phone className="w-4 h-4" />, label: "연락처", value: "010-3047-9118" },
    { icon: <Mail className="w-4 h-4" />, label: "이메일", value: "hs0910506@naver.com" },
    { icon: <GraduationCap className="w-4 h-4" />, label: "제1전공", value: "국민대학교 - 지능형반도체융합전자전공" },
    { icon: <Shield className="w-4 h-4" />, label: "병역사항", value: "육군 군악병 병장 만기전역" },
    { icon: <User className="w-4 h-4" />, label: "나이", value: "25세 (2002.03.11)" },
    { icon: <GraduationCap className="w-4 h-4" />, label: "다전공", value: "국민대학교 - 양자보안차세대통신전공" },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center section-padding relative overflow-hidden bg-background text-foreground transition-colors">
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400/5 dark:bg-blue-600/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400/5 dark:bg-purple-600/20 blur-[120px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-5xl w-full"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="px-4 py-1.5 rounded-full border border-border bg-background/80 text-sm font-medium mb-8 inline-block backdrop-blur-sm"
        >
          여기에 뭐 쓸지 고민하는 중
        </motion.span>

        <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tight">
          안녕하세요, <span className="text-gradient">박하늘</span>입니다
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          여기도 뭐 쓸지 고민해야함
        </p>

        {/* Personal Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 text-left max-w-4xl mx-auto">
          {personalInfo.map((info, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-2xl glass hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                {info.icon}
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">{info.label}</p>
                <p className="text-sm font-semibold">{info.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <Link
            href="#contact"
            className="px-10 py-4 rounded-2xl bg-foreground text-background font-bold hover:opacity-90 transition-all scale-100 hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/10"
          >
            Contact Me
          </Link>
          <div className="flex gap-4 items-center">
            <a href="https://github.com" target="_blank" className="p-4 rounded-2xl glass hover:bg-background transition-colors shadow-lg shadow-black/5" title="GitHub">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" className="p-4 rounded-2xl glass hover:bg-background transition-colors shadow-lg shadow-black/5" title="LinkedIn">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 animate-bounce"
      >
        <ChevronDown className="text-muted-foreground w-8 h-8" />
      </motion.div>
    </section>
  );
}
