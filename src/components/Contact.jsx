'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const myWhatsAppNumber = "8801635141786";
  const myEmail = "saisabray1402@gmail.com";

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const mailtoLink =
      `mailto:${myEmail}` +
      `?subject=${encodeURIComponent(formData.subject)}` +
      `&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
    window.location.href = mailtoLink;
  };

  const openWhatsApp = (e) => {
    e.preventDefault();
    const text = `Hello, my name is ${formData.name}. ${formData.message}`;
    const url = `https://wa.me/${myWhatsAppNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const inputAnimation = {
    focus: { scale: 1.01, borderColor: "rgba(52, 211, 153, 0.5)" },
    initial: { scale: 1, borderColor: "rgba(255, 255, 255, 0.1)" }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-24 px-8 max-w-7xl mx-auto bg-base-300 rounded-[2rem] my-24 shadow-2xl overflow-hidden" 
      id="contact"
    >
      <div className="grid md:grid-cols-2 gap-24">
        <div className="p-4 md:p-8">
          <h2 className="text-5xl font-bold text-white mb-6 font-space-grotesk">
            Start a <br /><span className="text-primary">Conversation</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12 font-manrope">Contact Me through</p>
          <div className="space-y-8">
            {[
              { icon: 'mail', label: 'Email', value: 'saisabray1402@gmail.com' },
              { icon: 'location_on', label: 'Location', value: 'Dhaka,Bangladesh' }
            ].map((info, i) => (
              <motion.div 
                key={i}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 group"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all shadow-lg">
                  <span className="material-symbols-outlined">{info.icon}</span>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">{info.label}</div>
                  <div className="text-white font-medium text-lg">{info.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="bg-base-100 p-8 rounded-2xl border border-white/5 shadow-inner">
          <form className="space-y-6" onSubmit={sendEmail}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { id: 'name', label: 'Full Name', placeholder: 'John Doe', type: 'text' },
                { id: 'email', label: 'Email Address', placeholder: 'john@example.com', type: 'email' }
              ].map((field) => (
                <div key={field.id} className="form-control w-full">
                  <label className="label">
                    <span className="label-text text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
                      {field.label}
                    </span>
                  </label>
                  <motion.input
                    variants={inputAnimation}
                    whileFocus="focus"
                    initial="initial"
                    id={field.id}
                    value={formData[field.id]}
                    onChange={handleChange}
                    className="input input-bordered w-full bg-base-200 border-white/10 text-white focus:border-primary transition-all outline-none"
                    placeholder={field.placeholder}
                    type={field.type}
                    required
                  />
                </div>
              ))}
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
                  Subject
                </span>
              </label>
              <motion.input
                variants={inputAnimation}
                whileFocus="focus"
                initial="initial"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                className="input input-bordered w-full bg-base-200 border-white/10 text-white focus:border-primary transition-all outline-none"
                placeholder="Project Inquiry"
                type="text"
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
                  Message
                </span>
              </label>
              <motion.textarea
                variants={inputAnimation}
                whileFocus="focus"
                initial="initial"
                id="message"
                value={formData.message}
                onChange={handleChange}
                className="textarea textarea-bordered h-32 w-full bg-base-200 border-white/10 text-white focus:border-primary transition-all outline-none"
                placeholder="Tell me about your project..."
                required
              ></motion.textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary flex-1 font-bold uppercase tracking-widest h-auto py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg"
                type="submit"
              >
                Send Email
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={openWhatsApp}
                className="btn  btn-success text-white flex-1 font-bold uppercase tracking-widest h-auto py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-white hover:text-black   transition-all"
              >
                WhatsApp Chat
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
