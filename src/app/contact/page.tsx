'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle,
  MessageSquare
} from 'lucide-react'
import { toast } from 'sonner'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const courses = [
  { value: '', label: 'Выберите курс' },
  { value: 'web-dev', label: 'Веб-разработка' },
  { value: 'ux-ui', label: 'UX/UI Дизайн' },
  { value: 'marketing', label: 'Digital Маркетинг' },
  { value: 'video', label: 'Видеомейкинг' },
  { value: 'pm', label: 'Project Management' },
  { value: 'english', label: 'English for IT' },
  { value: 'other', label: 'Другое / Консультация' },
]

const contactInfo = [
  { 
    icon: Mail, 
    title: 'Email', 
    value: 'support@skillup.ru',
    link: 'mailto:support@skillup.ru'
  },
  { 
    icon: Phone, 
    title: 'Телефон', 
    value: '+7 (800) 555-35-35',
    link: 'tel:+78005553535'
  },
  { 
    icon: MapPin, 
    title: 'Адрес', 
    value: 'Москва, ул. Примерная, 1',
    link: null
  },
]

const workingHours = [
  { day: 'Понедельник - Пятница', hours: '09:00 - 21:00' },
  { day: 'Суббота', hours: '10:00 - 18:00' },
  { day: 'Воскресенье', hours: 'Выходной' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email) {
      toast.error('Пожалуйста, заполните обязательные поля')
      return
    }

    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', {
      icon: <CheckCircle className="w-4 h-4 text-green-500" />,
    })
    
    setFormData({
      name: '',
      email: '',
      course: '',
      message: ''
    })
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-slate-950 to-fuchsia-900/20" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold">
              Свяжитесь{' '}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                с нами
              </span>
            </h1>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Остались вопросы? Заполните форму и мы ответим в течение 24 часов
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-violet-400" />
                  Отправить заявку
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Имя <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ваше имя"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="course" className="block text-sm font-medium mb-2">
                      Интересующий курс
                    </label>
                    <select
                      id="course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-violet-500 focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      {courses.map((course) => (
                        <option key={course.value} value={course.value}>
                          {course.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Сообщение
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ваш вопрос или сообщение..."
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:border-violet-500 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Отправить заявку
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Contact Details */}
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <h3 className="text-lg font-semibold mb-6">Контактная информация</h3>
                <div className="space-y-4">
                  {contactInfo.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-violet-500/20 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-violet-400" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-400">{item.title}</div>
                        {item.link ? (
                          <a 
                            href={item.link} 
                            className="font-medium hover:text-violet-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="font-medium">{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-violet-400" />
                  Режим работы
                </h3>
                <div className="space-y-3">
                  {workingHours.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-slate-400">{item.day}</span>
                      <span className={item.hours === 'Выходной' ? 'text-slate-500' : ''}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Help */}
              <div className="bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 rounded-2xl p-6 border border-violet-500/20">
                <h3 className="text-lg font-semibold mb-2">Нужна помощь?</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Наши консультанты помогут подобрать подходящий курс
                </p>
                <a 
                  href="tel:+78005553535"
                  className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm font-medium"
                >
                  <Phone className="w-4 h-4" />
                  Позвонить сейчас
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800"
          >
            <div className="aspect-[21/9] bg-slate-800 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-violet-400 mx-auto mb-4" />
                  <p className="text-slate-400">Москва, ул. Примерная, 1</p>
                  <p className="text-slate-500 text-sm mt-2">Офис на 3 этаже</p>
                </div>
              </div>
              {/* Decorative grid pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full" style={{
                  backgroundImage: 'linear-gradient(rgba(139,92,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold">Часто задаваемые вопросы</h2>
            <p className="text-slate-400 mt-4">
              Ответы на популярные вопросы вы можете найти в нашем разделе FAQ
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
              {[
                'Как проходят занятия?',
                'Есть ли рассрочка?',
                'Выдаёте ли сертификаты?',
                'Помогаете с трудоустройством?'
              ].map((q, i) => (
                <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <p className="text-slate-300">{q}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
