import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  CheckCircle2,
  TreeDeciduous,
  HardHat,
  Building2,
  Wrench
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { cn } from '../lib/utils';
import { services } from '../servicesData';
import { Link } from 'react-router-dom';

const inquirySchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  serviceType: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message should be at least 10 characters').max(2000),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1920&auto=format&fit=crop" 
          alt="Lush Garden" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 px-4 py-2 rounded-full mb-6">
            <ShieldCheck className="text-emerald-400 w-4 h-4" />
            <span className="text-emerald-100 text-xs font-bold uppercase tracking-wider">Green India Green Services</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Designing Nature, <br />
            <span className="text-emerald-400">Building Excellence.</span>
          </h1>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Premier provider of Garden Construction, Interior Designing, Water Fountain Maintenance, and Landscaping services based in Patna. We bring life to your spaces with sustainable and aesthetic solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="/#services" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all group"
            >
              Explore Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="/#contact" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold flex items-center justify-center transition-all"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-6 hidden lg:block">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl flex gap-12"
        >
          <div>
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-xs text-emerald-400 uppercase font-bold">Projects Done</div>
          </div>
          <div className="w-px bg-white/20" />
          <div>
            <div className="text-3xl font-bold text-white">200+</div>
            <div className="text-xs text-emerald-400 uppercase font-bold">Skilled Staff</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Comprehensive Solutions</h3>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We offer a wide range of specialized services designed to maintain, secure, and enhance your physical assets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Link 
              key={idx}
              to={`/services/${service.id}`}
              className="block group"
            >
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 group-hover:shadow-xl transition-all flex flex-col h-full overflow-hidden"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className={cn("absolute top-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg", service.color)}>
                    <service.icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">{service.title}</h4>
                  <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="text-emerald-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema)
  });

  const onSubmit = async (data: InquiryFormValues) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...data,
        createdAt: serverTimestamp(),
        status: 'new'
      });
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-2/5 p-12 lg:p-16 bg-emerald-600 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-4xl font-bold mb-6">Let's create something beautiful.</h3>
              <p className="text-emerald-100 mb-12 text-lg">
                Ready to transform your space with our expert garden and interior services? Our team in Patna is ready to provide a custom quote tailored to your vision.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200 font-bold uppercase tracking-wider">Call Us</div>
                    <div className="text-xl font-medium">+91 94310 24242</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200 font-bold uppercase tracking-wider">Email Us</div>
                    <div className="text-xl font-medium">info@greenindiasevice.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-emerald-200 font-bold uppercase tracking-wider">Visit Us</div>
                    <div className="text-xl font-medium">Patna, Bihar, India</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/20">
              <div className="text-sm font-bold uppercase tracking-widest text-emerald-200 mb-4">Follow Us</div>
              <div className="flex gap-4">
                {['LinkedIn', 'Instagram', 'Facebook'].map(social => (
                  <a key={social} href="#" className="text-white hover:text-emerald-200 transition-colors font-medium">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-3/5 p-12 lg:p-16">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <h4 className="text-3xl font-bold text-white mb-4">Message Sent!</h4>
                <p className="text-slate-400 text-lg">
                  Thank you for reaching out. Our team will contact you shortly.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-emerald-500 font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                    <input 
                      {...register('name')}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input 
                      {...register('email')}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Phone (Optional)</label>
                    <input 
                      {...register('phone')}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Service Interested In</label>
                    <select 
                      {...register('serviceType')}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      {services.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                    {errors.serviceType && <p className="text-rose-500 text-xs mt-1">{errors.serviceType.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Your Message</label>
                  <textarea 
                    {...register('message')}
                    rows={4}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    placeholder="Tell us about your project requirements..."
                  />
                  {errors.message && <p className="text-rose-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=1200&auto=format&fit=crop" 
                alt="Green India Terrace Garden" 
                className="rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 rounded-[3rem] ring-1 ring-inset ring-black/10 pointer-events-none" />
              <div className="absolute -bottom-8 -right-8 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden md:block transform transition-transform duration-500 group-hover:translate-y-[-4px]">
                <div className="text-4xl font-bold mb-1">10+</div>
                <div className="text-sm font-medium opacity-80">Years of Excellence</div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-emerald-600 font-bold uppercase tracking-widest text-sm mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Green India Green Services Private Limited</h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Based in Patna, Bihar, we are a leading provider of specialized services in garden construction, interior designing, and water fountain maintenance. Our mission is to blend nature with modern living spaces through innovative designs and sustainable practices.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Whether it's a natural terrace garden, a luxury swimming pool, or a sophisticated office interior, our team of experts ensures high-quality execution and long-term maintenance. We take pride in our commitment to quality, integrity, and customer satisfaction.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-800">Expert Team</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-800">Quality Service</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-800">Timely Delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-emerald-600 w-5 h-5" />
                </div>
                <span className="font-bold text-slate-800">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ContactForm />
    </>
  );
}
