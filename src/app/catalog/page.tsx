'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Clock, Users, Star, Code, Palette, TrendingUp, 
  Camera, Briefcase, Globe, Filter, ChevronRight
} from 'lucide-react'
import Link from 'next/link'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const categories = [
  { id: 'all', label: 'Все курсы' },
  { id: 'development', label: 'Разработка' },
  { id: 'design', label: 'Дизайн' },
  { id: 'marketing', label: 'Маркетинг' },
  { id: 'management', label: 'Управление' },
  { id: 'languages', label: 'Языки' },
]

const courses = [
  { 
    id: 1,
    icon: Code, 
    title: 'Веб-разработка с нуля', 
    desc: 'Полный курс по современной веб-разработке. React, Node.js, TypeScript, базы данных. От основ до продвинутых техник.',
    duration: '6 месяцев',
    students: '2 500+',
    price: '45 000 ₽',
    rating: 4.9,
    level: 'С нуля',
    category: 'development',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    modules: 24,
  },
  { 
    id: 2,
    icon: Palette, 
    title: 'UX/UI Дизайн', 
    desc: 'Научитесь создавать удобные интерфейсы в Figma. Исследование пользователей, прототипирование, дизайн-системы.',
    duration: '4 месяца',
    students: '1 800+',
    price: '35 000 ₽',
    rating: 4.8,
    level: 'Для начинающих',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    modules: 18,
  },
  { 
    id: 3,
    icon: TrendingUp, 
    title: 'Digital Маркетинг', 
    desc: 'SEO, SMM, контекстная реклама, аналитика. Всё для привлечения клиентов из интернета.',
    duration: '3 месяца',
    students: '3 200+',
    price: '28 000 ₽',
    rating: 4.9,
    level: 'С нуля',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    modules: 15,
  },
  { 
    id: 4,
    icon: Camera, 
    title: 'Видеомейкинг', 
    desc: 'Съёмка, монтаж, цветокоррекция, работа со звуком. Создавайте профессиональный видеоконтент.',
    duration: '4 месяца',
    students: '1 200+',
    price: '32 000 ₽',
    rating: 4.7,
    level: 'Для начинающих',
    category: 'marketing',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
    modules: 16,
  },
  { 
    id: 5,
    icon: Briefcase, 
    title: 'Project Management', 
    desc: 'Agile, Scrum, управление командой и продуктами. Станьте профессиональным проектным менеджером.',
    duration: '2 месяца',
    students: '950+',
    price: '25 000 ₽',
    rating: 4.8,
    level: 'Средний',
    category: 'management',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    modules: 12,
  },
  { 
    id: 6,
    icon: Globe, 
    title: 'English for IT', 
    desc: 'Английский язык специально для IT-специалистов. Техническая лексика, общение с клиентами.',
    duration: '4 месяца',
    students: '2 100+',
    price: '20 000 ₽',
    rating: 4.9,
    level: 'Elementary+',
    category: 'languages',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80',
    modules: 20,
  },
]

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-slate-950 to-fuchsia-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold">
              Каталог{' '}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                курсов
              </span>
            </h1>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Выберите направление и начните обучение уже сегодня. Все курсы разработаны практикующими экспертами.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Courses */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-3 mb-12"
          >
            <div className="flex items-center gap-2 text-slate-400 mr-4">
              <Filter className="w-5 h-5" />
              <span className="text-sm">Фильтр:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Course Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-violet-500/50 transition-all"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  <course.icon className="absolute top-4 left-4 w-8 h-8 text-violet-400 drop-shadow-lg" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-violet-500/80 backdrop-blur-sm rounded-full text-xs font-medium">
                    {course.level}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{course.rating}</span>
                    </div>
                    <span className="text-slate-600">•</span>
                    <span className="text-sm text-slate-500">{course.modules} модулей</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold">{course.title}</h3>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2">{course.desc}</p>
                  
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
                    <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                      {course.price}
                    </span>
                    <button className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors">
                      Подробнее
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-slate-400">Курсы по выбранной категории не найдены</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold">Не нашли подходящий курс?</h2>
              <p className="text-violet-100 mt-4 max-w-md mx-auto">
                Свяжитесь с нами, и мы поможем подобрать оптимальную программу обучения
              </p>
              <Link
                href="/contact"
                className="inline-block mt-8 px-8 py-4 bg-white text-violet-600 rounded-full font-medium hover:bg-violet-50 transition-colors"
              >
                Связаться с нами
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
