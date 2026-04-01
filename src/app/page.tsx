'use client'

import { motion } from 'framer-motion'
import { 
  Play, Users, Clock, Star, Code, Palette, TrendingUp, 
  Camera, Briefcase, Globe, ChevronRight, Sparkles
} from 'lucide-react'
import Link from 'next/link'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const courses = [
  { 
    icon: Code, 
    title: 'Веб-разработка', 
    desc: 'React, Node.js, TypeScript',
    duration: '6 месяцев',
    students: '2 500+',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80'
  },
  { 
    icon: Palette, 
    title: 'UX/UI Дизайн', 
    desc: 'Figma, прототипирование',
    duration: '4 месяца',
    students: '1 800+',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80'
  },
  { 
    icon: TrendingUp, 
    title: 'Digital Маркетинг', 
    desc: 'SEO, SMM, контекстная реклама',
    duration: '3 месяца',
    students: '3 200+',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
  },
  { 
    icon: Camera, 
    title: 'Видеомейкинг', 
    desc: 'Съёмка, монтаж, цветокоррекция',
    duration: '4 месяца',
    students: '1 200+',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80'
  },
  { 
    icon: Briefcase, 
    title: 'Project Management', 
    desc: 'Agile, Scrum, Product Management',
    duration: '2 месяца',
    students: '950+',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
  },
  { 
    icon: Globe, 
    title: 'English for IT', 
    desc: 'Английский для IT-специалистов',
    duration: '4 месяца',
    students: '2 100+',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80'
  },
]

const features = [
  { icon: Play, title: 'Видеоуроки', desc: 'Более 500 часов контента в HD качестве' },
  { icon: Users, title: 'Менторы', desc: 'Персональная поддержка от практиков' },
  { icon: Clock, title: 'Гибкость', desc: 'Учитесь в удобном для вас темпе' },
  { icon: Star, title: 'Сертификат', desc: 'Подтверждённый документ о квалификации' },
]

const reviews = [
  { name: 'Алексей К.', course: 'Веб-разработка', text: 'Отличный курс! За 6 месяцев с нуля устроился на работу junior-разработчиком.', rating: 5 },
  { name: 'Мария С.', course: 'UX/UI Дизайн', text: 'Очень структурированная программа. Ментор всегда на связи.', rating: 5 },
  { name: 'Дмитрий В.', course: 'Маркетинг', text: 'Научился настраивать рекламу и получил первых клиентов уже во время обучения.', rating: 5 },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-slate-950 to-fuchsia-900/30" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-fuchsia-500/20 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full text-sm text-violet-400 mb-6 border border-violet-500/20"
            >
              <Sparkles className="w-4 h-4" />
              Начни учиться сегодня
            </motion.span>
            
            <motion.h1 
              variants={fadeIn}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight"
            >
              Прокачай свои
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                навыки
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg text-slate-400 mt-6 max-w-2xl mx-auto"
            >
              Онлайн-курсы от практиков для тех, кто хочет строить карьеру в IT, дизайне и маркетинге
            </motion.p>
            
            <motion.div 
              variants={fadeIn}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              <Link 
                href="/catalog"
                className="px-8 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-full hover:opacity-90 transition-opacity font-medium"
              >
                Смотреть курсы
              </Link>
              <button className="flex items-center gap-2 px-8 py-4 border border-slate-700 rounded-full hover:border-slate-500 transition-colors">
                <Play className="w-5 h-5" />
                Как это работает
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={fadeIn}
              className="flex justify-center gap-8 sm:gap-16 mt-16"
            >
              {[
                { value: '15+', label: 'Курсов' },
                { value: '50k+', label: 'Студентов' },
                { value: '4.9', label: 'Рейтинг' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-violet-400 text-sm tracking-wider font-medium">Каталог</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Популярные курсы</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-slate-900 rounded-2xl overflow-hidden hover:ring-2 hover:ring-violet-500/50 transition-all cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  <course.icon className="absolute top-4 left-4 w-8 h-8 text-violet-400 drop-shadow-lg" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{course.title}</h3>
                  <p className="text-slate-400 text-sm mt-2">{course.desc}</p>
                  <div className="flex items-center gap-4 mt-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {course.students}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
                    <Link 
                      href="/catalog"
                      className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                    >
                      Подробнее
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 border border-violet-500 text-violet-400 rounded-full hover:bg-violet-500/10 transition-colors"
            >
              Все курсы
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-violet-400 text-sm tracking-wider font-medium">Почему мы</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Преимущества обучения</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-slate-800/30 rounded-2xl border border-slate-800 hover:border-violet-500/30 transition-colors"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-slate-400 text-sm mt-2">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-violet-400 text-sm tracking-wider font-medium">Отзывы</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">Что говорят студенты</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-900 p-6 rounded-2xl border border-slate-800"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 italic">&quot;{review.text}&quot;</p>
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <div className="font-medium">{review.name}</div>
                  <div className="text-sm text-slate-500">{review.course}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold">Готов начать обучение?</h2>
              <p className="text-violet-100 mt-4 max-w-md mx-auto">
                Оставь заявку и получи бесплатную консультацию от нашего специалиста
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 max-w-md mx-auto">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white text-violet-600 rounded-full font-medium hover:bg-violet-50 transition-colors"
                >
                  Связаться с нами
                </Link>
                <Link
                  href="/catalog"
                  className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                >
                  Выбрать курс
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
