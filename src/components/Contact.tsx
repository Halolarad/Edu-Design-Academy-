import { motion } from 'motion/react';
import { Facebook, Youtube, MessageCircle, Send, MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  const socials = [
    { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/share/1HE3cBjFnd/', color: 'hover:text-blue-500' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@designer2024-q7q?si=1y8nTadPqplJKzxF', color: 'hover:text-red-500' },
    { name: 'TikTok', icon: () => (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.14 1.01.23 2.1 1.01 2.73.73.61 1.74.81 2.67.65 1.08-.11 2.04-.85 2.45-1.84.15-.45.21-.93.21-1.41V.02z"/>
      </svg>
    ), url: 'https://www.tiktok.com/@loloradwan22?_r=1&_t=ZS-95MnTMfrk60', color: 'hover:text-pink-500' },
    { name: 'WhatsApp', icon: MessageCircle, url: 'https://wa.me/966510894030', color: 'hover:text-green-500' }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass-dark p-8 md:p-16 rounded-[48px] border-white/5 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-6">تواصل معنا</h2>
              <p className="text-gray-400 text-lg">
                نحن هنا للإجابة على استفساراتك ومساعدتك في اختيار البرنامج التدريبي الأنسب لك.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass p-8 rounded-[32px] flex items-center gap-6 justify-end text-right group hover:border-brand-cyan/50 transition-all">
                <div>
                  <h4 className="font-bold text-xl mb-1">واتساب</h4>
                  <p className="text-gray-400 text-lg" dir="ltr">00966510894030</p>
                  <a 
                    href="https://wa.me/966510894030" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-cyan text-sm font-bold mt-2 inline-block hover:underline"
                  >
                    تواصل الآن
                  </a>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8" />
                </div>
              </div>

              <div className="glass p-8 rounded-[32px] flex items-center gap-6 justify-end text-right group hover:border-brand-cyan/50 transition-all">
                <div>
                  <h4 className="font-bold text-xl mb-1">البريد الإلكتروني</h4>
                  <p className="text-gray-400 text-lg">halaradwan705@gmail.com</p>
                  <a 
                    href="mailto:halaradwan705@gmail.com"
                    className="text-brand-cyan text-sm font-bold mt-2 inline-block hover:underline"
                  >
                    أرسل بريداً
                  </a>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                  <Mail className="w-8 h-8" />
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <h4 className="font-bold mb-8">تابعنا على منصات التواصل</h4>
              <div className="flex gap-4 justify-center">
                {socials.map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("w-14 h-14 rounded-2xl glass flex items-center justify-center transition-all hover:scale-110 hover:bg-white/10", social.color)}
                  >
                    <social.icon className="w-7 h-7" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/966510894030"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all animate-bounce"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">1</span>
      </a>
    </section>
  );
}

import { cn } from '@/src/lib/utils';
