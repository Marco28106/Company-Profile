"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto mt-20 px-6 text-center relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50 to-white -z-10"></div>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-blue-700 mb-6"
      >
        Tentang <span className="text-gray-900">SkyTech Solutions</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto"
      >
        Berdiri sejak tahun 2020, <strong>SkyTech Solutions</strong> adalah perusahaan teknologi
        yang berfokus pada pengembangan software inovatif, sistem berbasis cloud, dan solusi
        berbasis AI yang membantu bisnis beradaptasi dan berkembang di era digital.
      </motion.p>

      {/* Mission & Vision */}
      <div className="mt-16 grid md:grid-cols-2 gap-10">
        {[
          {
            title: "Misi Kami",
            desc: "Memberdayakan bisnis di seluruh dunia lewat solusi digital yang handal, efisien, dan mudah dikembangkan.",
            icon: "🚀",
          },
          {
            title: "Visi Kami",
            desc: "Menjadi perusahaan teknologi yang menginspirasi kemajuan dan membawa dampak positif lewat inovasi digital.",
            icon: "🌎",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 border border-gray-100 transition-all duration-300"
          >
            <div className="text-5xl mb-3">{item.icon}</div>
            <h3 className="text-2xl font-semibold text-blue-600 mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Quote Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-6 rounded-3xl max-w-5xl mx-auto shadow-lg"
      >
        <p className="text-xl italic max-w-3xl mx-auto leading-relaxed">
          “Buat kami, inovasi bukan cuma soal teknologi — tapi soal gimana kita bisa bikin hidup
          orang dan bisnis jadi lebih mudah lewat solusi digital yang cerdas.”
        </p>
        <h4 className="mt-6 text-lg font-semibold">— CEO, SkyTech Solutions</h4>
      </motion.div>
    </section>
  );
}
