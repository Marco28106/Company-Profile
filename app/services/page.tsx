"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    id: "web-dev",
    title: "Pembuatan Website",
    desc: "Kami bikin website cepat, responsif, dan bisa menyesuaikan kebutuhan bisnismu.",
    icon: "💻",
  },
  {
    id: "ai-solutions",
    title: "Solusi AI",
    desc: "Bangun sistem pintar berbasis AI yang bisa bantu kerja jadi lebih efisien.",
    icon: "🤖",
  },
  {
    id: "cloud",
    title: "Integrasi Cloud",
    desc: "Akses data di mana aja dengan sistem cloud yang aman dan cepat.",
    icon: "☁️",
  },
  {
    id: "mobile-app",
    title: "Aplikasi Mobile",
    desc: "Kami kembangkan aplikasi mobile lintas platform dengan tampilan dan pengalaman terbaik.",
    icon: "📱",
  },
];

export default function Services() {
  return (
    <section className="max-w-7xl mx-auto mt-16 px-6 text-center relative">
      {/* Background lembut */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white -z-10"></div>

      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-16"
      >
        <h1 className="text-5xl font-extrabold text-blue-700 mb-6 drop-shadow-sm">
          Layanan Kami
        </h1>
        <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed mb-6">
          Di <strong>SkyTech Solutions</strong>, kami bantu kamu wujudkan ide digital jadi nyata —
          dari website keren, sistem berbasis AI, sampai aplikasi mobile yang bisa diandalkan.
        </p>
        <Link
          href="/contact"
          className="inline-block mt-4 bg-blue-600 text-white font-medium px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition-all duration-300"
        >
          Hubungi Kami
        </Link>
      </motion.div>

      {/* Daftar layanan */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 border border-gray-100 group"
          >
            <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-125">
              {s.icon}
            </div>
            <h3 className="text-2xl font-semibold text-blue-600 mb-3">{s.title}</h3>
            <p className="text-gray-600 text-base mb-6">{s.desc}</p>
            <Link
              href={`/services/${s.id}`}
              className="inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors duration-200"
            >
              Lihat Selengkapnya →
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Kenapa pilih kami */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl mx-auto mb-24"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Kenapa Harus Pilih SkyTech?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            {
              icon: "⚡",
              title: "Cepat & Efisien",
              desc: "Tim kami kerja cepat tapi tetap menjaga kualitas biar hasilnya maksimal.",
            },
            {
              icon: "🎨",
              title: "Desain Menarik",
              desc: "Kami percaya tampilan juga penting — biar pengguna betah dan gampang dipakai.",
            },
            {
              icon: "🤝",
              title: "Kerja Bareng",
              desc: "Setiap proyek kami anggap kolaborasi. Ide kamu tetap jadi prioritas utama.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-blue-600 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Ajakan kolaborasi */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-6 rounded-3xl shadow-xl max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-4">
          Siap Naik Level Bareng SkyTech?
        </h2>
        <p className="text-lg mb-6 max-w-3xl mx-auto">
          Yuk ngobrol santai bareng tim kami. Kita bantu kamu bikin solusi digital yang keren, cepat, dan pastinya sesuai kebutuhan.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-100 transition-all duration-300"
        >
          Mulai Sekarang
        </Link>
      </motion.div>
    </section>
  );
}
