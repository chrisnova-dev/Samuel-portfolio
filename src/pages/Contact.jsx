import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, MapPin } from 'lucide-react';

export default function Contact() {

  const email = "mgbenyac@gmail.com";
  const phone = "07062431453";
  const whatsappNumber = "+2347062431453";
  const location = "Ebonyi State, Nigeria";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="min-h-screen text-white pt-40 pb-20 px-6 flex flex-col items-center justify-center"
    >
      <div className="max-w-3xl w-full text-center">
        

        <div className="mb-16">
          <h1 className="text-3xl md:text-5xl font-black mb-2">
            CONTACT <span className="text-blue-600">ME</span>
          </h1>

          <p className="text-gray-400 text-lg">Choose your preferred way to reach out.</p>
        </div>


        <div className="grid grid-cols-1 gap-4 w-full max-w-md mx-auto">
          
          {/* Email Button */}
          <a 
            href={`mailto:${email}`}
            className="group flex items-center justify-between bg-slate-800 border border-gray-900 p-5 rounded-2xl hover:border-blue-600 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-600/10 p-3 rounded-xl text-blue-500">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Me</p>
                <p className="text-gray-200 font-medium">{email}</p>
              </div>
            </div>
            <span className="text-blue-600 group-hover:translate-x-1 transition-transform">→</span>
          </a>

          {/* Phone Call Button */}
          <a 
            href={`tel:${phone}`}
            className="group flex items-center justify-between bg-slate-800 border border-gray-900 p-5 rounded-2xl hover:border-green-600 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-600/10 p-3 rounded-xl text-green-500">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Call Me</p>
                <p className="text-gray-200 font-medium">{phone}</p>
              </div>
            </div>
            <span className="text-green-600 group-hover:translate-x-1 transition-transform">→</span>
          </a>

          {/* WhatsApp Button */}
          <a 
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between bg-slate-800 border border-gray-900 p-5 rounded-2xl hover:border-emerald-500 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500/10 p-3 rounded-xl text-emerald-500">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">WhatsApp</p>
                <p className="text-gray-200 font-medium">Chat on WhatsApp</p>
              </div>
            </div>
            <span className="text-emerald-500 group-hover:translate-x-1 transition-transform">→</span>
          </a>

          <div className="flex items-center gap-4 bg-slate-800 border border-gray-800/50 p-5 rounded-2xl">
            <div className="bg-gray-500/10 p-3 rounded-xl text-gray-500">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Location</p>
              <p className="text-gray-200 font-medium">{location}</p>
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
}