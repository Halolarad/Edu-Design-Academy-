import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit2, LogOut, Layout, Star, Save, X, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'testimonials' | 'portfolio'>('testimonials');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    content: '',
    title: '',
    description: '',
    image: '',
    category: '',
    rating: 5
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const q = query(collection(db, activeTab), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setItems(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, activeTab);
    });
    return () => unsubscribe();
  }, [user, activeTab]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert('خطأ في تسجيل الدخول. تأكد من البيانات.');
    }
  };

  const handleLogout = () => signOut(auth);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const data = activeTab === 'testimonials' 
        ? { 
            name: formData.name, 
            role: formData.role, 
            content: formData.content, 
            image: formData.image, 
            rating: formData.rating,
            createdAt: editingItem ? editingItem.createdAt : serverTimestamp()
          }
        : { 
            title: formData.title, 
            description: formData.description, 
            image: formData.image, 
            category: formData.category,
            createdAt: editingItem ? editingItem.createdAt : serverTimestamp()
          };

      if (editingItem) {
        await updateDoc(doc(db, activeTab, editingItem.id), data);
      } else {
        await addDoc(collection(db, activeTab), data);
      }
      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, activeTab);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من الحذف؟')) return;
    try {
      await deleteDoc(doc(db, activeTab, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, activeTab);
    }
  };

  const openEdit = (item: any) => {
    setEditingItem(item);
    setFormData({
      ...formData,
      ...item
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      role: '',
      content: '',
      title: '',
      description: '',
      image: '',
      category: '',
      rating: 5
    });
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-brand-dark"><Loader2 className="w-10 h-10 animate-spin text-brand-cyan" /></div>;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-8 md:p-12 rounded-[40px] w-full max-w-md border-white/10"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black mb-2">لوحة التحكم</h1>
            <p className="text-gray-400">سجل الدخول لإدارة محتوى الأكاديمية</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2 text-right">
              <label className="text-sm font-bold text-gray-400">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                placeholder="admin@edudesign.academy"
                required
              />
            </div>
            <div className="space-y-2 text-right">
              <label className="text-sm font-bold text-gray-400">كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                placeholder="••••••••"
                required
              />
            </div>
            <button className="w-full py-4 bg-brand-purple rounded-xl font-black text-lg hover:bg-brand-purple/80 transition-all">
              دخول
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col" dir="rtl">
      {/* Admin Nav */}
      <header className="glass border-b border-white/10 px-6 py-4 sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between">
          <h2 className="text-xl font-black hidden md:block">لوحة التحكم</h2>
          
          <div className="flex items-center gap-4 md:gap-8">
            <button 
              onClick={() => setActiveTab('portfolio')}
              className={cn(
                "flex items-center gap-2 font-bold transition-colors",
                activeTab === 'portfolio' ? "text-brand-cyan" : "text-gray-400 hover:text-white"
              )}
            >
              <Layout className="w-5 h-5" />
              الأعمال
            </button>
            <button 
              onClick={() => setActiveTab('testimonials')}
              className={cn(
                "flex items-center gap-2 font-bold transition-colors",
                activeTab === 'testimonials' ? "text-brand-cyan" : "text-gray-400 hover:text-white"
              )}
            >
              <Star className="w-5 h-5" />
              الشهادات
            </button>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 font-bold hover:text-red-300 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">خروج</span>
          </button>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => { resetForm(); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-6 py-3 bg-brand-cyan rounded-xl font-bold hover:bg-brand-cyan/80 transition-all"
          >
            <Plus className="w-5 h-5" />
            إضافة جديد
          </button>
          <h3 className="text-2xl font-bold">
            {activeTab === 'testimonials' ? 'إدارة الشهادات' : 'إدارة الأعمال'}
          </h3>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 animate-spin text-brand-cyan" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="glass p-6 rounded-3xl border-white/5 group">
                <div className="aspect-video rounded-2xl bg-white/5 mb-4 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt="item" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-bold mb-2 text-right">{item.name || item.title}</h4>
                <p className="text-sm text-gray-400 text-right mb-6 line-clamp-2">{item.content || item.description}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => openEdit(item)}
                    className="p-2 text-brand-cyan hover:bg-brand-cyan/10 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass p-8 rounded-[40px] w-full max-w-2xl max-h-[90vh] overflow-y-auto border-white/10"
            >
              <div className="flex items-center justify-between mb-8">
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X />
                </button>
                <h3 className="text-2xl font-bold">{editingItem ? 'تعديل' : 'إضافة جديد'}</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {activeTab === 'testimonials' ? (
                  <>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">الاسم</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                        required
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">الوظيفة / اللقب</label>
                      <input
                        type="text"
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">المحتوى</label>
                      <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right resize-none"
                        rows={4}
                        required
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">التقييم (1-5)</label>
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={formData.rating}
                        onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">العنوان</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                        required
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">التصنيف</label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                      />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="text-sm font-bold text-gray-400">الوصف</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right resize-none"
                        rows={4}
                        required
                      />
                    </div>
                  </>
                )}
                <div className="space-y-2 text-right">
                  <label className="text-sm font-bold text-gray-400">رابط الصورة</label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors text-right"
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </div>

                <button className="w-full py-4 bg-brand-cyan rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:bg-brand-cyan/80 transition-all">
                  <Save className="w-5 h-5" />
                  حفظ التغييرات
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
