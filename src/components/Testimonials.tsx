import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { Star, Quote } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = 'testimonials';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Testimonial[];
      setTestimonials(items);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return null;
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-24 bg-black/10">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="شهادات المتدربين" 
          subtitle="قصص نجاح من قلب الميدان التعليمي"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[32px] relative group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-brand-cyan/10 group-hover:text-brand-cyan/20 transition-colors" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(item.rating || 5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 relative z-10 leading-relaxed">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-purple"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold">{item.name}</h4>
                  <p className="text-xs text-brand-cyan">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
