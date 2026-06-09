'use client';

import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/lib/data';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import FormField from './FormField';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            Have a project in mind, a question, or just want to chat? Drop me a message and I'll get back to you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Info Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4 lg:gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 flex items-center gap-6 hover:bg-white/[0.07] transition-colors"
            >
              <div className="p-4 bg-cyan-500/10 text-cyan-400 rounded-2xl border border-cyan-500/20 shrink-0">
                <Mail size={28} />
              </div>
              <div>
                <h4 className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1">Email</h4>
                <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-gray-100 font-medium text-lg hover:text-cyan-400 transition-colors break-all">
                  {PORTFOLIO_DATA.personal.email}
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 flex items-center gap-6 hover:bg-white/[0.07] transition-colors"
            >
              <div className="p-4 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20 shrink-0">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1">Phone</h4>
                <a href={`tel:${PORTFOLIO_DATA.personal.phone}`} className="text-gray-100 font-medium text-lg hover:text-blue-400 transition-colors">
                  {PORTFOLIO_DATA.personal.phone}
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 flex items-center gap-6 hover:bg-white/[0.07] transition-colors"
            >
              <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-2xl border border-indigo-500/20 shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="text-gray-500 text-sm font-semibold tracking-wider uppercase mb-1">Location</h4>
                <p className="text-gray-100 font-medium text-lg">
                  {PORTFOLIO_DATA.about.location}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 lg:p-14"
          >
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col h-full justify-between">
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                  <FormField id="name" label="Your Name" required />
                  <FormField id="email" label="Your Email" type="email" required />
                </div>
                <FormField id="subject" label="Subject" required />
                <FormField id="message" label="Message" type="textarea" required />
              </div>
              
              <button 
                type="submit"
                className="mt-8 flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] group w-full sm:w-auto self-start"
              >
                <span>Send Message</span>
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
