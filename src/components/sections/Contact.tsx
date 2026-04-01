"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "hs0910506@naver.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding bg-background border-t border-border transition-colors">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">Let&apos;s Work Together</h2>
        <p className="text-lg text-muted-foreground mb-12">
          구체적인 협업 이나 프로젝트 제안은 아래 연락처로 편하게 문의주세요.
        </p>

        <div className="flex flex-col items-center gap-12 mb-16">
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={copyToClipboard}
              className="px-10 py-5 rounded-3xl bg-foreground text-background font-bold text-xl md:text-2xl hover:opacity-90 transition-all flex items-center gap-3 shadow-xl shadow-blue-500/10"
            >
              {email}
              {copied ? <Check className="w-6 h-6 text-green-600" /> : <Copy className="w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity" />}
            </button>
            <div className="h-6">
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-green-500 font-medium"
                >
                  Email Copied!
                </motion.span>
              )}
            </div>
          </div>

          <div className="flex gap-6">
            <a href="https://linkedin.com" target="_blank" className="p-4 rounded-2xl glass hover:bg-background/80 transition-all hover:scale-110">
              <Linkedin className="w-7 h-7" />
            </a>
            <a href="https://github.com" target="_blank" className="p-4 rounded-2xl glass hover:bg-background/80 transition-all hover:scale-110">
              <Github className="w-7 h-7" />
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-border text-sm text-muted-foreground italic">
          &copy; {new Date().getFullYear()} 박하늘. All rights reserved.
        </div>
      </div>
    </section>
  );
}
