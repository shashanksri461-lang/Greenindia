import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import { services } from '../servicesData';
import { cn } from '../lib/utils';

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!service) {
      navigate('/');
    }
  }, [service, navigate]);

  if (!service) return null;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link 
          to="/#services" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium mb-12 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className={cn("inline-flex p-3 rounded-2xl text-white mb-6", service.color)}>
              <service.icon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{service.title}</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              {service.fullDescription}
            </p>

            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Key Benefits</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">What We Offer</h3>
                <div className="space-y-4">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-lg text-slate-800 font-semibold">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="/#contact"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/20"
              >
                Request a Quote <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>

        {/* Product Catalog Section */}
        {service.products && (
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Product Catalog</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.products.map((product, idx) => (
                <div key={idx} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold text-slate-900 mb-1">{product.name}</h4>
                    <p className="text-emerald-600 font-bold text-sm mb-2">{product.price}</p>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4">{product.description}</p>
                    <a 
                      href="/#contact" 
                      className="mt-auto block text-center py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-50 transition-colors"
                    >
                      Inquire Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Section */}
        {service.gallery && service.gallery.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-32"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Service Gallery</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Take a closer look at our work and the high standards we maintain across every project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.gallery.map((img, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="aspect-square rounded-3xl overflow-hidden shadow-lg group relative"
                >
                  <img 
                    src={img} 
                    alt={`${service.title} gallery ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-medium text-sm">Project View {idx + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Process Section */}
        {service.process && (
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Our Delivery Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {service.process.map((step, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full">
                    <div className="text-4xl font-black text-emerald-500/10 mb-4">0{idx + 1}</div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                  {idx < service.process.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-slate-200 z-10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Section */}
        {service.faqs && (
          <div className="mt-32 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                  <h4 className="text-lg font-bold text-slate-900 mb-3 flex gap-3">
                    <span className="text-emerald-500">Q:</span> {faq.q}
                  </h4>
                  <p className="text-slate-600 leading-relaxed flex gap-3">
                    <span className="text-blue-500 font-bold">A:</span> {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Services */}
        <div className="mt-32 pt-24 border-t border-slate-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Other Services You Might Need</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.filter(s => s.id !== id).slice(0, 3).map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="group">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-xl transition-all h-full">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white", s.color)}>
                    <s.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">{s.title}</h4>
                  <p className="text-slate-500 text-sm line-clamp-2">{s.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
