"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center section-padding relative overflow-hidden">
      {/* Background Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/20 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <motion.span 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium mb-6 inline-block backdrop-blur-sm"
        >
          끊임없이 고민하고 문제를 해결하는 개발자
        </motion.span>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          안녕하세요, <span className="text-gradient">박한늘</span>입니다
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          사용자 중심의 가치를 실현하기 위해 기술적인 문제를 탐구하고, 
          효율적이며 확장 가능한 솔루션을 구축하는 것에 열정을 가지고 있습니다.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link 
            href="#contact" 
            className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 transition-all scale-100 hover:scale-105"
          >
            Contact Me
          </Link>
          <div className="flex gap-4 items-center px-4">
            <a href="https://github.com" target="_blank" className="p-3 rounded-full glass hover:bg-white/10 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" className="p-3 rounded-full glass hover:bg-white/10 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:example@email.com" className="p-3 rounded-full glass hover:bg-white/10 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 animate-bounce"
      >
        <ChevronDown className="text-muted-foreground w-6 h-6" />
      </motion.div>
    </section>
  );
}
