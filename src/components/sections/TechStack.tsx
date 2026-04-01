"use client";

import { motion } from "framer-motion";
import { Settings, Code2, Globe, Cpu } from "lucide-react";

const stacks = [
  {
    category: "Development",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "TypeScript", reason: "타입 안정성을 통한 런타임 에러 방지 및 유지보수성 향상" },
      { name: "Next.js", reason: "App Router 기반의 효율적인 데이터 페칭과 SEO 최적화" },
      { name: "React", reason: "컴포넌트 재사용성을 통한 빠른 UI 개발 및 상태 관리" }
    ]
  },
  {
    category: "Tools & Systems",
    icon: <Settings className="w-6 h-6" />,
    items: [
      { name: "Unity", reason: "복잡한 3D 가상 스튜디오 환경 구축 및 실시간 오디오 상호작용" },
      { name: "C#", reason: "객체 지향 프로그래밍을 통한 견고한 게임 엔진 스크립팅" },
      { name: "Python/PyTorch", reason: "인공지능 모델 학습 및 딥러닝 기반 상태 추정 알고리즘 개발" }
    ]
  }
];

export default function TechStack() {
  return (
    <section id="stack" className="section-padding bg-background transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tech Stack</h2>
          <p className="text-muted-foreground">단순한 숙련도보다는 어떤 문제를 해결하기 위해 도구를 사용했는가에 집중합니다.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {stacks.map((group, idx) => ( group.category &&
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl glass border border-border"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
                  {group.icon}
                </div>
                <h3 className="text-xl font-bold">{group.category}</h3>
              </div>

              <div className="space-y-6">
                {group.items.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex items-center gap-3 mb-2">
                       <h4 className="font-semibold text-lg">{item.name}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
