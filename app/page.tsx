"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="text-center mt-20 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white -z-10"></div>

      {/* Hero Section */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold text-blue-700"
      >
        Selamat Datang di <span className="text-gray-900">SkyTech Solutions</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed"
      >
        Kami adalah partner digital yang bantu bisnis kamu berkembang lewat solusi teknologi yang cepat, aman, dan efisien. 
        Dari website sampai sistem custom — semua bisa kami bantuin dari nol sampai jadi.
      </motion.p>

      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        src="/untar.jpg"
        alt="Kantor SkyTech"
        className="mx-auto mt-12 rounded-3xl shadow-2xl w-full max-w-4xl border border-gray-200 hover:scale-105 transition-transform duration-300"
      />

      {/* Feature Cards */}
      <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          {
            title: "Solusi Inovatif",
            desc: "Kami bantu kamu wujudkan ide lewat software dan sistem digital yang modern dan mudah digunakan.",
            icon: "💡",
          },
          {
            title: "Tim Berpengalaman",
            desc: "Dibangun oleh developer, desainer, dan analis muda yang kreatif dan fokus pada hasil terbaik.",
            icon: "👨‍💻",
          },
          {
            title: "Jangkauan Luas",
            desc: "Kami udah bantuin klien dari berbagai kota dan negara buat naik level lewat transformasi digital.",
            icon: "🌍",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-6 rounded-3xl max-w-5xl mx-auto shadow-lg"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Wujudkan Bisnis Impianmu Bersama SkyTech
        </h2>
        <p className="text-lg mb-8 text-blue-100 max-w-2xl mx-auto">
          Yuk, mulai ubah ide kamu jadi kenyataan lewat inovasi digital yang keren, cepat, dan berdampak besar.
        </p>
        <a
          href="/about"
          className="bg-white text-blue-700 font-semibold py-3 px-8 rounded-full hover:bg-blue-50 transition duration-300"
        >
          Kenalan Lebih Lanjut →
        </a>
      </motion.div>
    </section>
  );
}
