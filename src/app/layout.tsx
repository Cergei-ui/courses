'use client'

import { useState, useEffect, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogIn, UserPlus, Mail, Lock, Check } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Toaster } from 'sonner'

const navItems = [
  { label: 'Каталог', href: '/catalog' },
  { label: 'О нас', href: '/about' },
  { label: 'Контакты', href: '/contact' },
]

export default function CoursesLayout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' })
  const [loginSuccess, setLoginSuccess] = useState(false)
  const [registerSuccess, setRegisterSuccess] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate login
    setLoginSuccess(true)
    setTimeout(() => {
      setShowLoginModal(false)
      setLoginSuccess(false)
      setLoginForm({ email: '', password: '' })
    }, 1500)
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate registration
    setRegisterSuccess(true)
    setTimeout(() => {
      setShowRegisterModal(false)
      setRegisterSuccess(false)
      setRegisterForm({ name: '', email: '', password: '' })
    }, 1500)
  }

  return (
    <html lang="ru">
      <body className="min-h-screen bg-slate-950 text-white antialiased">
        <Toaster position="top-right" />
        {/* Header */}
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-slate-950/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="w-10 h-10 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center"
                >
                  <span className="font-bold text-white">S</span>
                </motion.div>
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-xl font-semibold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent"
                >
                  SKILL UP
                </motion.span>
              </Link>

              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm transition-colors ${
                      pathname === item.href ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="hidden sm:flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Войти
                </button>
                <button 
                  onClick={() => setShowRegisterModal(true)}
                  className="hidden sm:flex items-center gap-2 px-5 py-2.5 border border-violet-500 text-violet-400 text-sm rounded-full hover:bg-violet-500/10 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  Регистрация
                </button>
                <Link
                  href="/catalog"
                  className="hidden sm:flex px-5 py-2.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-sm rounded-full hover:opacity-90 transition-opacity"
                >
                  Начать обучение
                </Link>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="lg:hidden p-2"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-slate-900 border-t border-slate-800"
              >
                <nav className="flex flex-col py-6 px-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`py-3 text-left border-b border-slate-800 transition-colors ${
                        pathname === item.href ? 'text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <button 
                    onClick={() => { setIsMenuOpen(false); setShowLoginModal(true); }}
                    className="mt-4 py-3 text-left text-slate-300 hover:text-white flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    Войти
                  </button>
                  <button 
                    onClick={() => { setIsMenuOpen(false); setShowRegisterModal(true); }}
                    className="mt-2 py-3 text-left text-violet-400 hover:text-violet-300 flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    Регистрация
                  </button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Login Modal */}
        <AnimatePresence>
          {showLoginModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
              onClick={() => setShowLoginModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900 rounded-2xl p-8 w-full max-w-md border border-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                {loginSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold">Успешный вход!</h3>
                    <p className="text-slate-400 mt-2">Добро пожаловать в SKILL UP</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold">Вход в аккаунт</h3>
                      <button onClick={() => setShowLoginModal(false)} className="text-slate-400 hover:text-white">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <label className="text-sm text-slate-400 mb-2 block">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                          <input
                            type="email"
                            placeholder="email@example.com"
                            value={loginForm.email}
                            onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 pl-12 pr-4 py-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-slate-400 mb-2 block">Пароль</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                          <input
                            type="password"
                            placeholder="••••••••"
                            value={loginForm.password}
                            onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 pl-12 pr-4 py-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl font-medium hover:opacity-90 transition-opacity"
                      >
                        Войти
                      </button>
                    </form>
                    <div className="mt-6 text-center">
                      <p className="text-slate-400 text-sm">
                        Нет аккаунта?{' '}
                        <button 
                          onClick={() => { setShowLoginModal(false); setShowRegisterModal(true); }}
                          className="text-violet-400 hover:text-violet-300"
                        >
                          Зарегистрироваться
                        </button>
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Register Modal */}
        <AnimatePresence>
          {showRegisterModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
              onClick={() => setShowRegisterModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-slate-900 rounded-2xl p-8 w-full max-w-md border border-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                {registerSuccess ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-semibold">Регистрация успешна!</h3>
                    <p className="text-slate-400 mt-2">Добро пожаловать в SKILL UP</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold">Регистрация</h3>
                      <button onClick={() => setShowRegisterModal(false)} className="text-slate-400 hover:text-white">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    <form onSubmit={handleRegister} className="space-y-4">
                      <div>
                        <label className="text-sm text-slate-400 mb-2 block">Имя</label>
                        <input
                          type="text"
                          placeholder="Ваше имя"
                          value={registerForm.name}
                          onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})}
                          className="w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm text-slate-400 mb-2 block">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                          <input
                            type="email"
                            placeholder="email@example.com"
                            value={registerForm.email}
                            onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 pl-12 pr-4 py-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-slate-400 mb-2 block">Пароль</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                          <input
                            type="password"
                            placeholder="••••••••"
                            value={registerForm.password}
                            onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                            className="w-full bg-slate-800 border border-slate-700 pl-12 pr-4 py-3 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                            required
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl font-medium hover:opacity-90 transition-opacity"
                      >
                        Зарегистрироваться
                      </button>
                    </form>
                    <div className="mt-6 text-center">
                      <p className="text-slate-400 text-sm">
                        Уже есть аккаунт?{' '}
                        <button 
                          onClick={() => { setShowRegisterModal(false); setShowLoginModal(true); }}
                          className="text-violet-400 hover:text-violet-300"
                        >
                          Войти
                        </button>
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <Link href="/" className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-white text-sm">S</span>
                  </div>
                  <span className="font-semibold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                    SKILL UP
                  </span>
                </Link>
                <p className="text-slate-400 text-sm">
                  Онлайн-школа для тех, кто хочет строить карьеру в IT, дизайне и маркетинге
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Навигация</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:text-white transition-colors">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Курсы</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><Link href="/catalog" className="hover:text-white transition-colors">Веб-разработка</Link></li>
                  <li><Link href="/catalog" className="hover:text-white transition-colors">UX/UI Дизайн</Link></li>
                  <li><Link href="/catalog" className="hover:text-white transition-colors">Маркетинг</Link></li>
                  <li><Link href="/catalog" className="hover:text-white transition-colors">Видеомейкинг</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Контакты</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>support@skillup.ru</li>
                  <li>+7 (800) 555-35-35</li>
                  <li>Москва, ул. Примерная, 1</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-800">
              <p className="text-sm text-slate-500">© 2024 SKILL UP. Все права защищены.</p>
              <div className="flex gap-6 text-sm text-slate-400">
                <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
                <a href="#" className="hover:text-white transition-colors">Оферта</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
