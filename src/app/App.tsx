import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Zap, Trophy, Shield, Star, MessageCircle, ChevronDown, Check, Crown, Flame, Target } from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = '6281410125305';
  const createWhatsAppLink = (message: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="relative min-h-screen bg-[#0a0c14] text-white overflow-x-hidden">
      {/* Animated Background */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10" />
        <div className="absolute top-20 left-20 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </motion.div>

      {/* Floating Orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-2 h-2 rounded-full pointer-events-none"
          style={{
            background: i % 2 === 0 ? '#8b5cf6' : '#06b6d4',
            boxShadow: `0 0 20px ${i % 2 === 0 ? '#8b5cf6' : '#06b6d4'}`,
          }}
          animate={{
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/40 backdrop-blur-xl border-b border-violet-500/20' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Sparkles className="w-8 h-8 text-violet-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Levelday
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-300 hover:text-violet-400 transition-colors">Home</a>
            <a href="#paket" className="text-gray-300 hover:text-violet-400 transition-colors">Paket</a>
            <a href="#testimoni" className="text-gray-300 hover:text-violet-400 transition-colors">Testimoni</a>
            <a href="#faq" className="text-gray-300 hover:text-violet-400 transition-colors">FAQ</a>
          </div>

          <motion.a
            href={createWhatsAppLink('Halo, saya tertarik dengan Levelday!')}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34, 197, 94, 0.6)' }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Hubungi WhatsApp</span>
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-6 py-2 mb-8"
              animate={{
                boxShadow: ['0 0 20px rgba(139, 92, 246, 0.3)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.3)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Crown className="w-5 h-5 text-yellow-400" />
              <span className="text-violet-300">Gamifikasi Produktivitas Premium</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Level Up Hidupmu.
              </span>
              <br />
              <span className="text-white">Langganan 2 Bulan</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Mulai Rp10.000.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Akses penuh ke aplikasi gamifikasi produktivitas + bonus ebook premium.
              Perpanjang atau batalkan kapan saja.
            </p>

            <motion.a
              href="#paket"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-violet-500 to-cyan-500 px-10 py-5 rounded-full text-xl font-bold relative group overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Lihat Paket Premium</span>
              <Zap className="w-6 h-6 relative z-10" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>

            <motion.div
              className="mt-16"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 mx-auto text-violet-400 opacity-60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="paket" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Paket Langganan 2 Bulan
              </span>
            </h2>
            <p className="text-xl text-gray-400">Pilih paket yang sesuai dengan kebutuhanmu</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Package 1 - Starter */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-white/5 backdrop-blur-xl border border-violet-500/30 rounded-3xl p-8 transition-all duration-500"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>Starter</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-violet-400">Rp10.000</span>
                  <span className="text-gray-400">/ 2 bulan</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-violet-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">1x Aplikasi Levelday (Fitur Lengkap)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-violet-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Langganan 2 bulan penuh</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-violet-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Akses penuh selama 60 hari</span>
                </li>
              </ul>

              <motion.a
                href={createWhatsAppLink('Halo, saya ingin berlangganan Paket Starter (Rp10.000 / 2 bulan)')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/50 px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle className="w-5 h-5" />
                Pilih Paket via WhatsApp
              </motion.a>

              <p className="text-xs text-gray-500 text-center mt-4">
                Langganan 2 bulan • Perpanjang otomatis • Bisa batalkan kapan saja
              </p>
            </motion.div>

            {/* Package 2 - Growth */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-white/5 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 transition-all duration-500"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-1.5 rounded-full text-sm font-bold">
                Recommended
              </div>

              <div className="mb-6 mt-4">
                <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>Growth</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-cyan-400">Rp20.000</span>
                  <span className="text-gray-400">/ 2 bulan</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">1x Aplikasi Levelday (Fitur Lengkap)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Gratis 1 Ebook: "1% Tumbuh Lebih Baik Setiap Hari"</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">Akses penuh selama 60 hari</span>
                </li>
              </ul>

              <motion.a
                href={createWhatsAppLink('Halo, saya ingin berlangganan Paket Growth (Rp20.000 / 2 bulan)')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 hover:from-cyan-500/30 hover:to-violet-500/30 border border-cyan-500/50 px-6 py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle className="w-5 h-5" />
                Pilih Paket via WhatsApp
              </motion.a>

              <p className="text-xs text-gray-500 text-center mt-4">
                Langganan 2 bulan • Perpanjang otomatis • Bisa batalkan kapan saja
              </p>
            </motion.div>

            {/* Package 3 - Ultimate (HIGHLIGHTED) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -15, scale: 1.05 }}
              className="relative bg-gradient-to-br from-violet-500/20 to-cyan-500/20 backdrop-blur-xl border-2 border-yellow-400/60 rounded-3xl p-8 md:scale-105 transition-all duration-500"
              style={{
                boxShadow: '0 0 60px rgba(250, 204, 21, 0.3), 0 0 100px rgba(139, 92, 246, 0.2)',
              }}
            >
              <motion.div
                className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 px-8 py-2 rounded-full text-sm font-bold flex items-center gap-2"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(250, 204, 21, 0.5)',
                    '0 0 40px rgba(250, 204, 21, 0.8)',
                    '0 0 20px rgba(250, 204, 21, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown className="w-5 h-5" />
                BEST VALUE • PALING POPULER
              </motion.div>

              <div className="mb-6 mt-4">
                <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  Ultimate
                </h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                    Rp25.000
                  </span>
                  <span className="text-gray-400">/ 2 bulan</span>
                </div>
                <p className="text-sm text-yellow-400 font-semibold">Hemat besar – Nilai total Rp60.000+ hanya Rp25.000</p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-4 mb-6">
                <p className="text-yellow-300 font-semibold text-center mb-3 flex items-center justify-center gap-2">
                  <Flame className="w-5 h-5" />
                  Dapat 2 Aplikasi Levelday Sekaligus
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-violet-400" />
                    <span>Levelday Productivity (Gamifikasi & Level Up)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-cyan-400" />
                    <span>Levelday Gym & Workout (Build Your Body)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-yellow-400/30 rounded-2xl p-4 mb-8">
                <p className="text-yellow-300 font-semibold mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  Gratis 3 Ebook Premium (senilai jutaan):
                </p>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 font-bold">1.</span>
                    <span>Build Your Body, Build Your Awareness</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 font-bold">2.</span>
                    <span>1% Tumbuh Lebih Baik Setiap Hari</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 font-bold">3.</span>
                    <span>100 Cara Manusia Memikirkan Dunia: Dari Api Sampai AI</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-400/30 rounded-xl p-3 mb-6">
                <p className="text-center text-yellow-300 text-sm font-semibold">
                  ⭐ Paling Worth It • Paling Direkomendasikan • Value Terbaik ⭐
                </p>
                <p className="text-center text-gray-400 text-xs mt-1">
                  Cocok untuk yang ingin naik level di gym sekaligus produktivitas dalam satu paket
                </p>
              </div>

              <motion.a
                href={createWhatsAppLink('Halo, saya ingin berlangganan Paket Ultimate (Rp25.000 / 2 bulan) - BEST VALUE!')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-black px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all duration-300"
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 50px rgba(250, 204, 21, 0.8)'
                }}
                whileTap={{ scale: 0.97 }}
                animate={{
                  boxShadow: ['0 0 20px rgba(250, 204, 21, 0.4)', '0 0 35px rgba(250, 204, 21, 0.6)', '0 0 20px rgba(250, 204, 21, 0.4)']
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown className="w-6 h-6" />
                Pilih Paket 3 via WhatsApp
              </motion.a>

              <p className="text-xs text-gray-500 text-center mt-4">
                Langganan 2 bulan • Perpanjang otomatis • Bisa batalkan kapan saja
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Apa yang Kamu Dapatkan
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: 'Gamifikasi Penuh', desc: 'Level up, XP, achievement, dan sistem reward yang bikin produktivitas jadi menyenangkan' },
              { icon: Trophy, title: 'Fitur Premium', desc: 'Akses semua fitur tanpa batasan selama 2 bulan penuh' },
              { icon: Shield, title: 'Fleksibel', desc: 'Perpanjang otomatis atau batalkan kapan saja tanpa ribet' },
              { icon: Star, title: 'Bonus Ebook', desc: 'Dapatkan ebook premium senilai jutaan rupiah (paket tertentu)' },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                  boxShadow: '0 0 40px rgba(139, 92, 246, 0.4)'
                }}
                className="bg-white/5 backdrop-blur-xl border border-violet-500/30 rounded-2xl p-8 text-center transition-all duration-500"
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoni" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Apa Kata Mereka
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: 'Budi Santoso', role: 'Software Engineer', text: 'Levelday bikin saya lebih konsisten coding setiap hari. Sistem XP-nya bikin ketagihan!' },
              { name: 'Siti Nurhaliza', role: 'Content Creator', text: 'Gamifikasi yang seru! Produktivitas naik drastis dalam 2 bulan pertama.' },
              { name: 'Andi Wijaya', role: 'Entrepreneur', text: 'Paket Ultimate worth it banget. Dapet 2 app + 3 ebook cuma Rp25.000!' },
              { name: 'Maya Putri', role: 'Designer', text: 'Akhirnya ada app yang bikin produktivitas terasa kayak main game. Love it!' },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 40px rgba(6, 182, 212, 0.4)'
                }}
                className="bg-white/5 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8 transition-all duration-500"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-violet-400">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Pertanyaan Umum
              </span>
            </h2>
          </motion.div>

          <Accordion.Root type="single" collapsible className="space-y-4">
            {[
              {
                question: 'Bagaimana cara berlangganan?',
                answer: 'Klik tombol WhatsApp pada paket yang kamu pilih, lalu lakukan pembayaran sesuai instruksi. Akses akan diberikan setelah pembayaran dikonfirmasi.',
              },
              {
                question: 'Apakah bisa dibatalkan kapan saja?',
                answer: 'Ya, kamu bisa batalkan kapan saja tanpa penalti. Cukup hubungi kami via WhatsApp sebelum periode perpanjangan.',
              },
              {
                question: 'Bagaimana cara mendapatkan ebook bonus?',
                answer: 'Ebook akan dikirimkan otomatis via email atau WhatsApp setelah pembayaran dikonfirmasi (untuk paket Growth dan Ultimate).',
              },
              {
                question: 'Apakah ada garansi uang kembali?',
                answer: 'Kami menawarkan garansi 7 hari uang kembali jika kamu tidak puas dengan layanan kami.',
              },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Accordion.Item
                  value={`item-${i}`}
                  className="bg-white/5 backdrop-blur-xl border border-violet-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:border-violet-500/50"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="w-full px-8 py-6 text-left flex items-center justify-between group">
                      <span className="font-semibold text-lg">{faq.question}</span>
                      <ChevronDown className="w-5 h-5 text-violet-400 transition-transform duration-300 group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-8 pb-6 text-gray-400">
                    {faq.answer}
                  </Accordion.Content>
                </Accordion.Item>
              </motion.div>
            ))}
          </Accordion.Root>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-violet-500/20 to-cyan-500/20 backdrop-blur-xl border-2 border-violet-500/50 rounded-3xl p-12"
            style={{
              boxShadow: '0 0 60px rgba(139, 92, 246, 0.3)',
            }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Siap Naik Level Selama 2 Bulan ke Depan?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Mulai perjalananmu menuju produktivitas maksimal dengan sistem gamifikasi yang bikin ketagihan.
            </p>
            <motion.a
              href={createWhatsAppLink('Halo, saya ingin tahu lebih lanjut tentang Levelday dan paket langganan 2 bulan!')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 px-12 py-5 rounded-full text-xl font-bold transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 50px rgba(34, 197, 94, 0.6)'
              }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: ['0 0 20px rgba(34, 197, 94, 0.3)', '0 0 40px rgba(34, 197, 94, 0.5)', '0 0 20px rgba(34, 197, 94, 0.3)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MessageCircle className="w-6 h-6" />
              Chat Langsung via WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-violet-500/20 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-violet-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Levelday
            </span>
          </div>
          <p className="text-gray-500">© 2026 Levelday. Level up your life with RPG gamification.</p>
        </div>
      </footer>
    </div>
  );
}