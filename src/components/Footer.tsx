import { Rocket } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-cyan to-brand-purple rounded-lg flex items-center justify-center text-white">
              <Rocket className="w-5 h-5" />
            </div>
            <span className="text-lg font-black">Edu Design Academy</span>
          </div>
          
          <p className="text-gray-500 text-sm text-center md:text-right">
            © {new Date().getFullYear()} جميع الحقوق محفوظة. تم التطوير بكل حب لدعم التعليم العربي.
          </p>
          
          <div className="flex items-center gap-6 text-sm font-bold text-gray-400">
            <a href="/admin" className="hover:text-brand-cyan transition-colors">لوحة التحكم</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
