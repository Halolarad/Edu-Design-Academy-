import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { 
  Video, 
  Wand2, 
  Clock, 
  Calendar, 
  MonitorPlay, 
  BadgePercent, 
  Smartphone, 
  CheckCircle2, 
  Sparkles,
  MessageCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Workshops() {
  const learningPoints = [
    { text: "كيف تحوّل فكرة بسيطة إلى فيديو احترافي", icon: Sparkles },
    { text: "إنشاء شخصيات واقعية أو كرتونية بسهولة", icon: Wand2 },
    { text: "تصميم مشاهد سينمائية جذابة", icon: Video },
    { text: "كتابة نصوص وسرد تلقائي باحتراف", icon: MonitorPlay },
    { text: "التحكم في زوايا الكاميرا والإخراج", icon: Video },
    { text: "إنتاج فيديو كامل في دقائق باستخدام الذكاء الاصطناعي", icon: Sparkles },
  ];

  const appFeatures = [
    "توليد الشخصيات الرئيسية",
    "إنشاء المكان الرئيسي",
    "تقسيم الفيديو إلى مشاهد احترافية",
    "كتابة النص السردي لكل مشهد",
    "تحديد حركة الكاميرا والزوايا",
    "توحيد نبرة الفيديو بالكامل"
  ];

  return (
    <section id="workshops" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="ورش العمل" 
          subtitle="تعلم مهارات محددة في وقت قياسي مع تطبيق عملي مكثف"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark rounded-[48px] border-white/10 overflow-hidden"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Side - Content */}
            <div className="lg:col-span-7 p-8 md:p-12 lg:p-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan/20 text-brand-cyan text-sm font-bold mb-6">
                <Wand2 className="w-4 h-4" />
                ورشة عمل حصرية
              </div>
              
              <h3 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                سحر صناعة الفيديوهات <span className="gradient-text">بالذكاء الاصطناعي</span>
              </h3>
              
              <p className="text-xl text-gray-300 mb-8 font-medium">
                من فكرة إلى فيديو احترافي في دقائق… بالذكاء الاصطناعي فقط!
              </p>

              <div className="glass p-6 rounded-2xl mb-10 border-brand-cyan/20">
                <p className="text-gray-300 leading-relaxed italic">
                  "هل ما زلت تعتقد أن صناعة الفيديو تحتاج خبرة ومونتاج معقد؟ الحقيقة تغيّرت تمامًا… الآن يمكنك تحويل أي فكرة في رأسك إلى فيديو كامل جاهز للنشر بدون خبرة… بدون برامج صعبة… وبدون وقت ضائع!"
                </p>
              </div>

              <h4 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Sparkles className="text-brand-cyan" />
                ماذا ستتعلم في هذه الورشة؟
              </h4>

              <div className="grid sm:grid-cols-2 gap-4 mb-12">
                {learningPoints.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 group">
                    <div className="mt-1 w-6 h-6 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-white transition-all">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-gray-300 text-sm md:text-base">{point.text}</span>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div className="glass p-4 rounded-2xl text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-brand-purple" />
                  <p className="text-xs text-gray-400 mb-1">المدة</p>
                  <p className="font-bold">يومين</p>
                </div>
                <div className="glass p-4 rounded-2xl text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-brand-purple" />
                  <p className="text-xs text-gray-400 mb-1">كل يوم</p>
                  <p className="font-bold">2 – 3 ساعات</p>
                </div>
                <div className="glass p-4 rounded-2xl text-center">
                  <MonitorPlay className="w-8 h-8 mx-auto mb-2 text-brand-purple" />
                  <p className="text-xs text-gray-400 mb-1">المنهج</p>
                  <p className="font-bold">تدريب عملي 100%</p>
                </div>
              </div>

              <div className="mt-10 lg:hidden">
                <a
                  href="https://wa.me/966510894030"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-brand-purple rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-6 h-6" />
                  سجل في الورشة الآن
                </a>
              </div>
            </div>

            {/* Right Side - Features & Pricing */}
            <div className="lg:col-span-5 bg-white/5 p-8 md:p-12 lg:p-16 border-r border-white/10">
              <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-500 text-sm font-bold mb-6">
                  <BadgePercent className="w-4 h-4" />
                  المفاجأة الأولى
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-black text-white">300</span>
                  <span className="text-xl font-bold text-gray-400">جنيه فقط!</span>
                </div>
                <p className="text-brand-cyan font-bold">(فرصة مش هتتكرر بسهولة)</p>
              </div>

              <div className="space-y-8">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-white/10 relative overflow-hidden group">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
                  
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold mb-4">
                    🚀 Game Changer
                  </div>
                  
                  <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Smartphone className="text-brand-cyan" />
                    المفاجأة الأقوى
                  </h4>
                  
                  <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                    هتحصل على تطبيق ذكي مخصص لصناعة الفيديوهات بالذكاء الاصطناعي 🤖
                  </p>

                  <div className="space-y-3">
                    {appFeatures.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                        <CheckCircle2 className="w-3 h-3 text-brand-cyan" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-center p-6 glass rounded-2xl">
                  <p className="text-sm text-gray-400 mb-4">ببساطة: فكرة واحدة = فيديو كامل جاهز للنشر!</p>
                  <a
                    href="https://wa.me/966510894030"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-brand-cyan rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  >
                    <MessageCircle className="w-6 h-6" />
                    احجز مكانك الآن
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
