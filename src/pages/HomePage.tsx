import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Search,
  Target,
  Share2,
  Palette,
  Zap,
  Users,
  Award,
  Clock,
  FileCheck,
  ArrowRight,
  Mail,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    comment: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Placeholder for form submission
    console.log("Form submitted:", formData);
    
    toast({
      title: "Заявка отправлена!",
      description: "Мы свяжемся с вами в ближайшее время.",
    });
    
    setIsModalOpen(false);
    setFormData({ name: "", phone: "", email: "", comment: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 pt-2 pb-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-2">
              <img className="rounded-full" src="../../images/logo.jpg" alt=""  width={90} height={90}/>
            </div>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[hsl(217,91%,60%)] hover:bg-[hsl(217,91%,55%)] text-white font-semibold px-8 py-6 text-base rounded-lg transition-all hover:scale-105"
            >
              Оставить заявку
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/30 to-white">
          <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth="0.5" opacity="0.2"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Animated Gradient Orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[hsl(217,91%,60%)]/10 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[hsl(199,89%,48%)]/10 rounded-full blur-3xl" 
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[hsl(217,91%,60%)]/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Animated Lines */}
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(217,91%,60%)]/20 to-transparent"
          animate={{ 
            scaleX: [0, 1, 0],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            repeatDelay: 2 
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(199,89%,48%)]/20 to-transparent"
          animate={{ 
            scaleX: [0, 1, 0],
            opacity: [0, 0.5, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            repeatDelay: 2,
            delay: 2
          }}
        />
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[hsl(222,47%,11%)] leading-tight mb-6 text-balance"
            >
              Полный цикл digital-услуг:{" "}
              <span className="relative inline-block">
                <span className="text-[hsl(217,91%,60%)]">от идеи до результата</span>
                <motion.span
                  className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                />
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg sm:text-xl md:text-2xl text-[hsl(215,16%,47%)] mb-12 max-w-4xl mx-auto leading-relaxed font-medium"
            >
              Разработка сайтов и приложений • SEO и контекст • Таргет и SMM • Брендинг и контент
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="group bg-[hsl(217,91%,60%)] hover:bg-[hsl(217,91%,55%)] text-white font-bold px-12 py-8 text-xl rounded-xl shadow-2xl shadow-blue-500/25 transition-all hover:scale-105 hover:shadow-blue-500/40 relative overflow-hidden"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />
                <span className="relative">Оставить заявку</span>
                <ArrowRight className="relative ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Trust Badges with Animation */}
            <motion.div 
              variants={fadeInUp}
              className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-[hsl(215,16%,47%)] font-semibold"
            >
              {['5+ лет опыта', '200+ проектов', '20+ специалистов', '99% довольных клиентов'].map((badge, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[hsl(217,91%,60%)]/20 shadow-sm"
                >
                  <div className="w-2 h-2 bg-[hsl(217,91%,60%)] rounded-full animate-pulse" />
                  <span>{badge}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator with Enhanced Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-28 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2"
        >
          <span className="text-xs text-[hsl(215,16%,47%)] font-semibold tracking-wider uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[hsl(217,91%,60%)] rounded-full flex items-start justify-center p-2"
          >
            <motion.div 
              className="w-1.5 h-1.5 bg-[hsl(217,91%,60%)] rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>

        {/* Running Marquee at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 py-4 bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] overflow-hidden">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: [0, -1000] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...Array(3)].map((_, groupIndex) => (
              <div key={groupIndex} className="flex items-center space-x-8 px-4">
                {['Веб-разработка', 'Мобильные приложения', 'SEO продвижение', 'Контекстная реклама', 'SMM', 'Брендинг', 'UI/UX дизайн', 'E-commerce'].map((service, i) => (
                  <div key={`${groupIndex}-${i}`} className="flex items-center space-x-8">
                    <span className="text-white font-bold text-lg">{service}</span>
                    <div className="w-2 h-2 bg-white/50 rounded-full" />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-7xl mx-auto"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[hsl(222,47%,11%)] text-center mb-4"
            >
              Наши услуги
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-[hsl(215,16%,47%)] text-center mb-16 max-w-2xl mx-auto"
            >
              Комплексные решения для вашего бизнеса
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Code2,
                  title: "Веб-разработка и мобильные приложения",
                  description: "Создание современных сайтов и приложений любой сложности"
                },
                {
                  icon: Search,
                  title: "SEO и поисковое продвижение",
                  description: "Вывод в топ поисковых систем и увеличение органического трафика"
                },
                {
                  icon: Target,
                  title: "Контекстная и таргетированная реклама",
                  description: "Настройка эффективных рекламных кампаний с гарантией результата"
                },
                {
                  icon: Share2,
                  title: "SMM и контент",
                  description: "Управление соцсетями и создание вовлекающего контента"
                },
                {
                  icon: Palette,
                  title: "Брендинг и дизайн",
                  description: "Разработка фирменного стиля и визуальной идентичности"
                },
                {
                  icon: Zap,
                  title: "Комплексное digital-сопровождение",
                  description: "Полный спектр услуг под ключ для вашего развития"
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ 
                    y: -12, 
                    transition: { duration: 0.3, type: "spring", stiffness: 300 } 
                  }}
                  className="group relative p-8 bg-white border border-gray-100 rounded-2xl hover:border-[hsl(217,91%,60%)] transition-all hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden"
                >
                  {/* Animated Background Gradient on Hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-[hsl(217,91%,60%)]/5 via-[hsl(199,89%,48%)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  {/* Corner Accent */}
                  <motion.div 
                    className="absolute -top-10 -right-10 w-20 h-20 bg-[hsl(217,91%,60%)]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <service.icon className="h-7 w-7 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-[hsl(222,47%,11%)] mb-3 group-hover:text-[hsl(217,91%,60%)] transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-[hsl(215,16%,47%)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Shimmer Effect */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    initial={false}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-blue-50/30 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[hsl(217,91%,60%)]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[hsl(199,89%,48%)]/10 rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-7xl mx-auto"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[hsl(222,47%,11%)] text-center mb-4"
            >
              Почему выбирают нас
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-[hsl(215,16%,47%)] text-center mb-16 max-w-3xl mx-auto"
            >
              Мы берём проект под ключ или передаём вашему проверенному подрядчику — вы получаете клиента и процент от сделки
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  icon: Clock,
                  title: "Более 5 лет на рынке",
                  description: "Опыт и экспертиза в digital"
                },
                {
                  icon: Users,
                  title: "Команда из 20+ специалистов",
                  description: "Профессионалы своего дела"
                },
                {
                  icon: Award,
                  title: "Гарантия сроков и результата",
                  description: "Прозрачные условия работы"
                },
                {
                  icon: FileCheck,
                  title: "Работаем по договору",
                  description: "Юридическая защита и надёжность"
                },
                {
                  icon: Target,
                  title: "Фокус на результате",
                  description: "Измеримые KPI и ROI"
                },
                {
                  icon: Zap,
                  title: "Быстрый старт",
                  description: "Начинаем работу в течение 3 дней"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ 
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  className="group relative flex items-start space-x-4 p-6 bg-white rounded-xl border border-gray-100 hover:border-[hsl(217,91%,60%)] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 overflow-hidden"
                >
                  {/* Hover Glow Effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-[hsl(217,91%,60%)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  
                  <div className="relative flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <item.icon className="h-6 w-6 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="relative">
                    <h3 className="font-bold text-[hsl(222,47%,11%)] mb-1 group-hover:text-[hsl(217,91%,60%)] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[hsl(215,16%,47%)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        {/* Floating Geometric Shapes */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 border-2 border-[hsl(217,91%,60%)]/20 rounded-lg"
          animate={{ 
            rotate: 360,
            y: [0, -20, 0]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-[hsl(199,89%,48%)]/10 rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            y: [0, 20, 0]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[hsl(222,47%,11%)] text-center mb-20 relative"
            >
              <span className="relative inline-block">
                Как мы работаем
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[hsl(217,91%,60%)] to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  number: "01",
                  title: "Анализ и планирование",
                  description: "Изучаем ваш бизнес и ставим чёткие цели"
                },
                {
                  number: "02",
                  title: "Разработка стратегии",
                  description: "Создаём детальный план достижения результата"
                },
                {
                  number: "03",
                  title: "Реализация",
                  description: "Запускаем проект и контролируем процесс"
                },
                {
                  number: "04",
                  title: "Результат и поддержка",
                  description: "Отчитываемся и масштабируем успех"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ 
                    y: -10,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  className="relative group"
                >
                  {/* Animated Number Background */}
                  <motion.div 
                    className="text-7xl font-black text-[hsl(217,91%,60%)]/10 mb-4 group-hover:text-[hsl(217,91%,60%)]/20 transition-colors duration-500"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {step.number}
                  </motion.div>
                  
                  {/* Glowing Dot */}
                  <motion.div 
                    className="absolute top-0 left-0 w-3 h-3 bg-[hsl(217,91%,60%)] rounded-full shadow-lg shadow-blue-500/50"
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [1, 0.5, 1]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  />

                  <h3 className="text-xl font-bold text-[hsl(222,47%,11%)] mb-3 group-hover:text-[hsl(217,91%,60%)] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[hsl(215,16%,47%)] leading-relaxed">
                    {step.description}
                  </p>
                  
                  {/* Animated Connector Line */}
                  {index < 3 && (
                    <motion.div 
                      className="hidden lg:block absolute top-12 left-full w-full h-0.5 overflow-hidden"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-[hsl(217,91%,60%)]/40 to-[hsl(217,91%,60%)]/10"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7 + index * 0.2, duration: 0.6 }}
                      />
                      
                      {/* Moving Dot on Line */}
                      <motion.div
                        className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-[hsl(217,91%,60%)] rounded-full shadow-lg shadow-blue-500/50"
                        animate={{ x: ['0%', '100%'] }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "linear",
                          delay: index * 0.5
                        }}
                      />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer with Contact Form */}
      <footer className="relative py-20 bg-[hsl(222,47%,11%)] text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            className="absolute top-10 right-10 w-64 h-64 bg-[hsl(217,91%,60%)]/30 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 left-10 w-64 h-64 bg-[hsl(199,89%,48%)]/30 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="footer-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-grid)" />
          </svg>
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <motion.h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Готовы начать проект?
            </motion.h2>
            <motion.p 
              className="text-lg text-blue-100 mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Свяжитесь с нами любым удобным способом
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
          
              
              
              <motion.a 
                href="mailto:info@qzr-it.ru"
                className="group flex items-center space-x-3 text-lg hover:text-[hsl(217,91%,60%)] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Mail className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                <span className="font-semibold">info@qzr-it.ru</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="group relative bg-[hsl(217,91%,60%)] hover:bg-[hsl(217,91%,55%)] text-white font-bold px-12 py-8 text-xl rounded-xl shadow-2xl shadow-blue-500/50 transition-all hover:scale-105 hover:shadow-blue-500/60 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
                <span className="relative">Оставить заявку</span>
                <ArrowRight className="relative ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          <div className="border-t border-white/10 pt-10 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
                      <img className="rounded-full" src="../../images/logo.jpg" alt=""  width={90} height={90}/>

            </div>
            <p className="text-blue-100/60">
              © 2025 Все права защищены
            </p>
          </div>
        </div>
      </footer>

      {/* Modal Form */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-[hsl(222,47%,11%)]">
              Оставить заявку
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[hsl(222,47%,11%)] font-semibold">
                Имя *
              </Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12 border-gray-200 focus:border-[hsl(217,91%,60%)] focus:ring-[hsl(217,91%,60%)]"
                placeholder="Ваше имя"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[hsl(222,47%,11%)] font-semibold">
                Телефон *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 border-gray-200 focus:border-[hsl(217,91%,60%)] focus:ring-[hsl(217,91%,60%)]"
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[hsl(222,47%,11%)] font-semibold">
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-12 border-gray-200 focus:border-[hsl(217,91%,60%)] focus:ring-[hsl(217,91%,60%)]"
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment" className="text-[hsl(222,47%,11%)] font-semibold">
                Комментарий / Задача
              </Label>
              <Textarea
                id="comment"
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="min-h-[100px] border-gray-200 focus:border-[hsl(217,91%,60%)] focus:ring-[hsl(217,91%,60%)] resize-none"
                placeholder="Расскажите о вашей задаче..."
              />
            </div>

            <div>
              <Button
                type="submit"
                className="w-full bg-[hsl(217,91%,60%)] hover:bg-[hsl(217,91%,55%)] text-white font-bold py-6 text-lg rounded-lg transition-all hover:scale-[1.02]"
              >
                Отправить заявку
              </Button>
              <p className="text-xs text-[hsl(215,16%,47%)] text-center mt-3">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
