import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { Award, CheckCircle, Star, Users } from 'lucide-react';

export default function Trainer() {
  const achievements = [
    "مدرب معتمد من الاتحاد الدولي للمدربين العرب",
    "حاصلة على شهادة TOT من الاتحاد الدولي للمدربين العرب (باعتماد الجيش الثالث)",
    "المدرب الرئيسي لمبادرة إدخال الذكاء الاصطناعي في المكتبات المدرسية على مستوى جمهورية مصر العربية",
    "خبرة في تدريب المعلمين والطلاب والموجهين",
    "مؤسسة Edu Design Academy"
  ];

  return (
    <section id="trainer" className="py-24 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-cyan via-brand-purple to-brand-cyan rounded-[40px] blur-2xl opacity-20 animate-pulse" />
            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden glass border-white/10">
              <img 
                src="https://picsum.photos/seed/trainer/800/1000" 
                alt="هالة رضوان"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-brand-dark to-transparent">
                <h3 className="text-3xl font-black mb-1">هالة رضوان</h3>
                <p className="text-brand-cyan font-medium">مدربة تكنولوجيا معلومات وذكاء اصطناعي</p>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              title="المدربة" 
              subtitle="تعرف على الخبرات التي تقود الأكاديمية"
              align="right"
              className="mb-8"
            />
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-gray-300 mb-8 leading-relaxed text-right"
            >
              متخصصة في تصميم المناهج التفاعلية وبناء المحتوى التعليمي الرقمي، تسعى لتمكين الجيل القادم من المعلمين والطلاب بأحدث أدوات العصر.
            </motion.p>

            <div className="space-y-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 justify-end text-right group"
                >
                  <span className="text-gray-300 group-hover:text-white transition-colors">{item}</span>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:bg-brand-cyan group-hover:text-white transition-all">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex justify-end"
            >
              <div className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold">مدربة معتمدة دولياً</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
