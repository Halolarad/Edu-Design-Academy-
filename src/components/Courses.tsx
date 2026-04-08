import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { BookOpen, Brain, Briefcase, GraduationCap, MessageCircle, Rocket, Zap } from 'lucide-react';

export default function Courses() {
  const availableCourses = [
    {
      id: 1,
      title: "AI For Educators",
      description: "تمكين المعلمين من استخدام أدوات الذكاء الاصطناعي لتحسين جودة التعليم وتوفير الوقت.",
      icon: GraduationCap,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "AI Diploma",
      description: "دبلومة شاملة تغطي كافة جوانب الذكاء الاصطناعي من الأساسيات حتى الاحتراف.",
      icon: Brain,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const specialCourses = [
    {
      title: "الريادة الذكية: تأسيس وإدارة المشاريع باستخدام الذكاء الاصطناعي",
      subtitle: "حول فكرتك إلى مشروع ناجح بأقل جهد وأعلى كفاءة",
      features: [
        { text: "توليد أفكار مشاريع مبتكرة", icon: Rocket },
        { text: "بناء خطة عمل متكاملة في دقائق", icon: BookOpen },
        { text: "تصميم الهوية البصرية والشعار بالذكاء الاصطناعي", icon: Zap },
        { text: "أتمتة العمليات الإدارية والمالية", icon: Briefcase }
      ],
      color: "brand-cyan"
    },
    {
      title: "الموظف الخارق (The Augmented Professional)",
      subtitle: "كن الموظف الذي لا يمكن الاستغناء عنه في عصر الذكاء الاصطناعي",
      features: [
        { text: "مضاعفة الإنتاجية الشخصية", icon: Zap },
        { text: "إتقان كتابة الأوامر (Prompt Engineering)", icon: Brain },
        { text: "تحليل البيانات واتخاذ القرارات الذكية", icon: Target },
        { text: "بناء مساعدك الشخصي الذكي", icon: Cpu }
      ],
      color: "brand-purple"
    }
  ];

  return (
    <section id="courses" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="الكورسات المتاحة" 
          subtitle="برامج تدريبية مصممة بعناية لتناسب احتياجات سوق العمل المتغير"
        />

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {availableCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass p-8 rounded-[32px] group hover:border-brand-cyan/50 transition-all"
            >
              <div className={cn("w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 text-white shadow-lg", course.color)}>
                <course.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
              <p className="text-gray-400 mb-6">{course.description}</p>
              <a 
                href="https://wa.me/966510894030"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-brand-cyan/10 hover:bg-brand-cyan text-brand-cyan hover:text-brand-dark rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                سجل الآن عبر واتساب
              </a>
            </motion.div>
          ))}
        </div>

        <div className="space-y-12">
          {specialCourses.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-dark p-8 md:p-12 rounded-[40px] border-white/5 relative overflow-hidden"
            >
              <div className={cn(
                "absolute top-0 right-0 w-64 h-64 opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2",
                i === 0 ? "bg-brand-cyan" : "bg-brand-purple"
              )} />
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-black mb-2 text-white">{course.title}</h3>
                <p className={cn("text-lg mb-10 font-medium", i === 0 ? "text-brand-cyan" : "text-brand-purple")}>
                  {course.subtitle}
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                  {course.features.map((feature, idx) => (
                    <div key={idx} className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                      <feature.icon className={cn("w-8 h-8 mb-4", i === 0 ? "text-brand-cyan" : "text-brand-purple")} />
                      <p className="font-bold text-sm">{feature.text}</p>
                    </div>
                  ))}
                </div>

                <a 
                  href="https://wa.me/966510894030"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105",
                    i === 0 ? "bg-brand-cyan text-brand-dark" : "bg-brand-purple text-white"
                  )}
                >
                  <MessageCircle className="w-5 h-5" />
                  سجل في هذا الكورس عبر واتساب
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="https://wa.me/966510894030"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-brand-purple rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(124,58,237,0.3)]"
          >
            <MessageCircle className="w-6 h-6" />
            احجز مكانك الآن عبر واتساب
          </a>
        </motion.div>

        <div className="mt-32">
          <SectionHeading 
            title="الكورسات المسجلة" 
            subtitle="قريبًا سيتم إتاحة الكورسات المسجلة للمشاهدة في أي وقت"
          />
          <div className="grid md:grid-cols-3 gap-8 opacity-50 grayscale">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass aspect-video rounded-3xl flex items-center justify-center border-dashed border-2">
                <p className="font-bold text-gray-500">قريباً</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { cn } from '@/src/lib/utils';
import { Target, Cpu } from 'lucide-react';
