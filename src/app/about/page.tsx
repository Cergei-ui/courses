'use client'

import { motion } from 'framer-motion'
import { 
  Target, Heart, Lightbulb, Users, Award, BookOpen,
  Linkedin, Twitter, Github
} from 'lucide-react'
import Link from 'next/link'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const values = [
  { 
    icon: Target, 
    title: 'Практичность', 
    desc: 'Мы учим только тому, что реально применяется в работе. Никакой теории ради теории.' 
  },
  { 
    icon: Heart, 
    title: 'Забота о студентах', 
    desc: 'Каждый студент получает поддержку ментора и может рассчитывать на помощь в любое время.' 
  },
  { 
    icon: Lightbulb, 
    title: 'Инновации', 
    desc: 'Мы постоянно обновляем программы обучения, следя за трендами индустрии.' 
  },
  { 
    icon: Users, 
    title: 'Сообщество', 
    desc: 'Наши выпускники становятся частью большого сообщества профессионалов.' 
  },
]

const team = [
  {
    name: 'Александр Петров',
    role: 'CEO & Основатель',
    bio: 'Бывший CTO в крупной IT-компании. 15+ лет в индустрии.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    social: { linkedin: '#', twitter: '#' }
  },
  {
    name: 'Елена Смирнова',
    role: 'Директор по образованию',
    bio: 'PhD в области педагогики. Разработала методологию обучения.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    social: { linkedin: '#', twitter: '#' }
  },
  {
    name: 'Михаил Козлов',
    role: 'Lead Developer & Ментор',
    bio: 'Full-stack разработчик с 10-летним опытом. Автор курса по веб-разработке.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    social: { linkedin: '#', github: '#' }
  },
  {
    name: 'Анна Волкова',
    role: 'Дизайн-директор',
    bio: 'UX/UI дизайнер в FAANG. 8+ лет опыта в продуктовой дизайне.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    social: { linkedin: '#', twitter: '#' }
  },
]

const stats = [
  { value: '2019', label: 'Год основания' },
  { value: '50 000+', label: 'Выпускников' },
  { value: '95%', label: 'Трудоустройство' },
  { value: '200+', label: 'Экспертов' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-slate-950 to-fuchsia-900/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold">
              О{' '}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                нас
              </span>
            </h1>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Мы создаём образовательную платформу, которая меняет жизни людей к лучшему
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-violet-400 text-sm tracking-wider font-medium">Наша история</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-4">
                От идеи до ведущей онлайн-школы
              </h2>
              <div className="mt-6 space-y-4 text-slate-400">
                <p>
                  SKILL UP появился в 2019 году, когда группа IT-специалистов заметила разрыв между 
                  классическим образованием и реальными требованиями рынка. Мы решили создать платформу, 
                  где учат именно тому, что нужно для успешной карьеры.
                </p>
                <p>
                  За 5 лет мы выросли из небольшого стартапа в одну из ведущих онлайн-школ России. 
                  Наши выпускники работают в Яндекс, VK, Сбере, и множестве других компаний.
                </p>
                <p>
                  Главный принцип — каждый курс создан практиками, которые сами работают в индустрии 
                  и знают актуальные требования рынка.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" 
                  alt="Team working" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl p-6">
                <div className="text-3xl font-bold">5 лет</div>
                <div className="text-violet-100">успешной работы</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-slate-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-violet-400 text-sm tracking-wider font-medium">Миссия</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Доступное образование для{' '}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                карьеры мечты
              </span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Мы верим, что качественное образование должно быть доступно каждому. 
              Наши курсы помогают людям сменить профессию и найти работу своей мечты.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-violet-500/30 transition-colors"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-slate-400 text-sm mt-2">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-violet-400 text-sm tracking-wider font-medium">Команда</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Люди, которые делают SKILL UP
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 rounded-2xl overflow-hidden group"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <div className="text-violet-400 text-sm">{member.role}</div>
                  <p className="text-slate-400 text-sm mt-2">{member.bio}</p>
                  <div className="flex gap-3 mt-4">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} className="text-slate-400 hover:text-violet-400 transition-colors">
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a href={member.social.twitter} className="text-slate-400 hover:text-violet-400 transition-colors">
                        <Twitter className="w-5 h-5" />
                      </a>
                    )}
                    {member.social.github && (
                      <a href={member.social.github} className="text-slate-400 hover:text-violet-400 transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                  </div>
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
            
            <div className="relative z-10">
              <Award className="w-12 h-12 mx-auto mb-4 text-violet-200" />
              <h2 className="text-3xl sm:text-4xl font-bold">Присоединяйтесь к SKILL UP</h2>
              <p className="text-violet-100 mt-4 max-w-md mx-auto">
                Начните обучение сегодня и станьте частью нашего сообщества профессионалов
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link
                  href="/catalog"
                  className="px-8 py-4 bg-white text-violet-600 rounded-full font-medium hover:bg-violet-50 transition-colors"
                >
                  Выбрать курс
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                >
                  Задать вопрос
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
