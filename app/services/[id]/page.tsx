"use client";

import { notFound } from "next/navigation";
import { motion } from "framer-motion";

const serviceData: Record<
  string,
  { title: string; content: string; icon: string; extra: string }
> = {
  "web-dev": {
    title: "Pengembangan Website",
    icon: "💻",
    content:
      "Tim kami ahli dalam membuat website modern yang cepat, responsif, dan mudah digunakan. Dengan teknologi seperti React, Next.js, dan Tailwind CSS, kami bantu bisnis kamu tampil profesional dan maksimal di dunia digital.",
    extra:
      "Mulai dari website company profile, toko online, hingga dashboard admin — semuanya kami desain dengan tampilan menarik dan performa tinggi.",
  },
  "ai-solutions": {
    title: "Solusi AI & Otomasi",
    icon: "🤖",
    content:
      "Kami mengembangkan sistem berbasis kecerdasan buatan untuk membantu bisnis berjalan lebih efisien. Dari analisis data otomatis hingga chatbot pintar, semua bisa disesuaikan dengan kebutuhanmu.",
    extra:
      "Dengan AI, kamu bisa menghemat waktu, meminimalkan kesalahan manusia, dan mendapatkan insight berharga dari data bisnis kamu.",
  },
  "cloud": {
    title: "Integrasi & Layanan Cloud",
    icon: "☁️",
    content:
      "SkyTech menyediakan layanan integrasi cloud yang aman dan scalable. Data dan sistem bisnis kamu bisa diakses kapan saja tanpa takut kehilangan performa.",
    extra:
      "Kami menggunakan platform seperti AWS, Google Cloud, dan Azure untuk memastikan infrastruktur kamu stabil, cepat, dan mudah dikembangkan.",
  },
  "mobile-app": {
    title: "Aplikasi Mobile",
    icon: "📱",
    content:
      "Kami juga mengembangkan aplikasi mobile lintas platform dengan tampilan menarik dan user experience yang nyaman.",
    extra:
      "Aplikasi buatan kami bisa digunakan di Android maupun iOS, cocok untuk bisnis yang ingin lebih dekat dengan pelanggan.",
  },
};

export default function ServiceDetail({ params }: { params: { id: string } }) {
  const service = serviceData[params.id];

  if (!service) return notFound();

  return (
    <section className="max-w-5xl mx-auto mt-20 px-6 text-center relative">
      {/* Background gradient lembut */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white -z-10"></div>

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="text-6xl mb-4">{service.icon}</div>
        <h1 className="text-4xl font-bold text-blue-700">{service.title}</h1>
      </motion.div>

      {/* Main Content */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-6"
      >
        {service.content}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto"
      >
        {service.extra}
      </motion.p>

      {/* Highlight Box */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-10 px-6 rounded-3xl shadow-lg max-w-4xl mx-auto"
      >
        <h2 className="text-2xl font-bold mb-3">Kenapa pilih layanan ini?</h2>
        <p className="text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Karena di <strong>SkyTech Solutions</strong>, kami nggak cuma bikin sistem,  
          tapi juga bantu kamu memahami dan mengembangkan teknologi yang bisa
          benar-benar berdampak buat bisnis kamu.
        </p>
      </motion.div>
    </section>
  );
}
