import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { Cpu, Globe, Target } from 'lucide-react';

export default function About() {
  const cards = [
    {
      title: "الرؤية",
      description: "أن نكون روادًا في دمج الذكاء الاصطناعي في التعليم في العالم العربي.",
      icon: Globe,
      color: "text-brand-cyan"
    },
    {
      title: "الرسالة",
      description: "تمكين الأفراد من استخدام التكنولوجيا والذكاء الاصطناعي بفعالية في التعليم والعمل.",
      icon: Target,
      color: "text-brand-purple"
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="عن الأكاديمية" 
          subtitle="أكاديمية متخصصة في تدريب المعلمين والخريجين على استخدام التكنولوجيا والذكاء الاصطناعي"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-brand-cyan/20 transition-colors" />
            <Cpu className="w-12 h-12 text-brand-cyan mb-6" />
            <h3 className="text-2xl font-bold mb-4">من نحن؟</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              أكاديمية متخصصة في تدريب المعلمين والخريجين على استخدام التكنولوجيا والذكاء الاصطناعي في التعليم وسوق العمل، مع تقديم برامج تدريبية مبتكرة تعتمد على التطبيق العملي. نحن نؤمن بأن المستقبل ينتمي لأولئك الذين يتقنون أدواته.
            </p>
          </motion.div>

          <div className="grid gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass p-8 rounded-3xl flex items-start gap-6"
              >
                <div className={cn("p-4 rounded-2xl bg-white/5", card.color)}>
                  <card.icon className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{card.title}</h4>
                  <p className="text-gray-400">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "تطوير مهارات المستقبل",
            "تأهيل الخريجين لسوق العمل",
            "دعم المعلمين بأدوات حديثة",
            "نشر ثقافة الذكاء الاصطناعي"
          ].map((goal, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-2xl text-center hover:border-brand-cyan/50 transition-colors"
            >
              <div className="w-12 h-12 bg-brand-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-cyan font-bold">
                {i + 1}
              </div>
              <p className="font-bold">{goal}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { cn } from '@/src/lib/utils';
