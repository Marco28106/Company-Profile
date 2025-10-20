"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="max-w-5xl mx-auto mt-20 px-6 text-center relative">
      {/* Background lembut */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white -z-10"></div>

      {/* Judul utama */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-blue-700 mb-4"
      >
        Hubungi Kami
      </motion.h1>

      <p className="text-gray-600 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
        Punya pertanyaan, ide kerja sama, atau cuma mau ngobrol santai?  
        Yuk, kirim pesan ke tim <strong>SkyTech Solutions</strong> — kami siap bantu kapan aja!
      </p>

      {/* Formulir kontak */}
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white/80 backdrop-blur-sm p-10 shadow-xl rounded-3xl border border-gray-100 hover:shadow-2xl transition-all duration-300"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-left">
            <label className="block text-gray-700 font-medium mb-2">
              Nama Kamu
            </label>
            <input
              type="text"
              placeholder="Masukkan nama lengkapmu"
              className="border border-gray-300 rounded-xl w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="text-left">
            <label className="block text-gray-700 font-medium mb-2">
              Alamat Email
            </label>
            <input
              type="email"
              placeholder="contoh@email.com"
              className="border border-gray-300 rounded-xl w-full p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="text-left mt-6">
          <label className="block text-gray-700 font-medium mb-2">
            Pesan Kamu
          </label>
          <textarea
            placeholder="Tulis pesanmu di sini..."
            className="border border-gray-300 rounded-xl p-3 w-full h-40 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold py-3 px-10 rounded-full hover:scale-105 hover:shadow-lg transition-all duration-300"
        >
          Kirim Pesan ✉️
        </button>
      </motion.form>

      {/* Info kontak tambahan */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-16 bg-blue-50 border border-blue-100 p-8 rounded-2xl shadow-sm max-w-3xl mx-auto"
      >
        <h3 className="text-2xl font-semibold text-blue-700 mb-4">
          Atau langsung hubungi kami di:
        </h3>
        <p className="text-gray-700 text-lg">
          📍 <strong>Jakarta, Indonesia</strong>
        </p>
        <p className="text-gray-700 text-lg mt-2">
          📞 <strong>+62 812 3456 7890</strong>
        </p>
        <p className="text-gray-700 text-lg mt-2">
          ✉️ <strong>contact@skytech.com</strong>
        </p>
      </motion.div>

      {/* Ajakan terakhir */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-6 rounded-3xl shadow-xl"
      >
        <h2 className="text-3xl font-bold mb-3">Yuk, ngobrol bareng SkyTech 🚀</h2>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Kami selalu terbuka buat ide, proyek, atau sekadar diskusi seru soal teknologi.
          Siapa tahu bisa jadi awal kolaborasi keren bareng kamu!
        </p>
      </motion.div>
    </section>
  );
}
