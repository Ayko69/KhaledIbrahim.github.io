import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Update document direction and lang attribute
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.greeting': 'Hello, I\'m',
    'hero.name': 'Khaled Ibrahim',
    'hero.title': 'Full Stack Developer & Systems Engineer',
    'hero.subtitle': '7+ years of programming passion | 3+ years of professional freelancing',
    'hero.cta.contact': 'Get In Touch',
    'hero.cta.cv': 'Download CV',
    
    // About Section
    'about.title': 'About Me',
    'about.description': 'Systems and web application developer with over 7 years of programming as a hobby and 3 years of professional freelancing experience. Specialized in custom systems development, automation bots, and sales & management platforms. I excel at analyzing client needs and designing innovative software solutions that enhance operational efficiency.',
    'about.location': 'Tripoli, Libya',
    'about.email': 'Email',
    'about.phone': 'Phone',
    'about.education': 'Education',
    'about.education.current': 'Currently studying at Faculty of Translation - University of Tripoli',
    'about.education.previous': 'Previously studied Information Technology for 2 years',
    'about.education.description': 'Combining technical skills with linguistic expertise',
    
    // Skills Section
    'skills.title': 'Technical Skills',
    'skills.languages': 'Programming Languages',
    'skills.frameworks': 'Frameworks & Tools',
    'skills.databases': 'Databases',
    'skills.specializations': 'Specializations',
    'skills.spec.fullstack': 'Full Stack Development',
    'skills.spec.bots': 'Bot Development & Automation',
    'skills.spec.scraping': 'Web Scraping',
    'skills.spec.ui': 'UI/UX Design',
    
    // Experience Section
    'experience.title': 'Professional Experience',
    'experience.freelancer': 'Freelance Developer',
    'experience.period': '2023 - Present',
    'experience.desc1': 'Executing comprehensive software projects for clients from various countries online',
    'experience.desc2': 'Developing advanced web systems and custom control panels',
    'experience.desc3': 'Designing automation bots for custom tasks (data management, communication, archiving, web scraping)',
    'experience.desc4': 'Creating electronic sales systems for POS and invoice management',
    'experience.timeline.hobby.period': '2017 - 2023',
    'experience.timeline.hobby.title': 'Programming as a Hobby',
    'experience.timeline.hobby.desc': 'Building personal projects and learning new technologies',
    'experience.timeline.pro.period': '2023 - Present',
    'experience.timeline.pro.title': 'Professional Freelancer',
    'experience.timeline.pro.desc': 'Delivering high-quality solutions to clients worldwide',
    
    // Projects Section
    'projects.title': 'Featured Projects',
    'projects.travel.title': 'Integrated Travel Agency System',
    'projects.travel.desc': 'Comprehensive system connecting all airlines in one interface, displaying detailed sales and booking information, with role-based access control for branch offices and precise tracking of daily reports.',
    'projects.travel.feature1': 'Multi-airline integration',
    'projects.travel.feature2': 'Role-based access control',
    'projects.travel.feature3': 'Real-time booking tracking',
    'projects.travel.feature4': 'Comprehensive reporting system',
    
    // Soft Skills
    'softskills.title': 'Professional Skills',
    'softskills.analytical': 'Analytical Thinking & Problem Solving',
    'softskills.time': 'Time Management & Task Organization',
    'softskills.learning': 'Fast Learning & Adaptability',
    'softskills.teamwork': 'Teamwork & Effective Communication',
    
    // Languages
    'languages.title': 'Languages',
    'languages.arabic': 'Arabic',
    'languages.arabic.level': 'Native',
    'languages.english': 'English',
    'languages.english.level': 'Excellent (Written & Spoken)',
    
    // Contact Section
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Have a project in mind? Let\'s work together!',
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.email.label': 'Email',
    'contact.phone.label': 'Phone',
    'contact.location.label': 'Location',
    'contact.available': 'Available for Freelance',
    'contact.available.desc': 'I\'m currently available for freelance projects and full-time opportunities. Let\'s build something amazing together!',
    
    // Projects Additional
    'projects.featured': 'Featured Project',
    'projects.learnmore': 'Learn More',
    'projects.bots.title': 'Automation Bots',
    'projects.bots.desc': 'Custom bots for Telegram and Discord with advanced automation features, data management, and web scraping capabilities.',
    'projects.ecommerce.title': 'E-commerce Platforms',
    'projects.ecommerce.desc': 'Complete sales management systems with POS integration, inventory tracking, and invoice generation for retail businesses.',
    'projects.scraping.title': 'Data Extraction Tools',
    'projects.scraping.desc': 'Sophisticated web scraping solutions for data collection, analysis, and automated reporting from various sources.',
    'projects.dashboards.title': 'Admin Dashboards',
    'projects.dashboards.desc': 'Intuitive control panels with real-time analytics, user management, and comprehensive reporting features.',
    
    // Stats
    'stats.years.coding': 'Years Coding',
    'stats.years.pro': 'Years Pro',
    'stats.projects': 'Projects',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.made': 'Made with',
    'footer.by': 'by Khaled Ibrahim',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'نبذة',
    'nav.skills': 'المهارات',
    'nav.experience': 'الخبرة',
    'nav.projects': 'المشاريع',
    'nav.contact': 'التواصل',
    
    // Hero Section
    'hero.greeting': 'مرحباً، أنا',
    'hero.name': 'خالد إبراهيم',
    'hero.title': 'مطور ويب متكامل ومهندس أنظمة',
    'hero.subtitle': '+7 سنوات من شغف البرمجة | +3 سنوات من العمل الحر الاحترافي',
    'hero.cta.contact': 'تواصل معي',
    'hero.cta.cv': 'تحميل السيرة الذاتية',
    
    // About Section
    'about.title': 'نبذة عني',
    'about.description': 'مطور نظم وتطبيقات ويب بخبرة تتجاوز 7 سنوات في البرمجة كهواية و3 سنوات من العمل الحر الاحترافي. متخصص في تطوير الأنظمة المخصصة، البوتات الأوتوماتيكية، ومنظومات المبيعات والإدارة. أتميز بالقدرة على تحليل احتياجات العملاء وتصميم حلول برمجية مبتكرة تزيد الكفاءة التشغيلية.',
    'about.location': 'طرابلس، ليبيا',
    'about.email': 'البريد الإلكتروني',
    'about.phone': 'الهاتف',
    'about.education': 'التعليم',
    'about.education.current': 'طالب حالياً في كلية الترجمة - جامعة طرابلس',
    'about.education.previous': 'دراسة سابقة في تقنية المعلومات لمدة سنتين',
    'about.education.description': 'الجمع بين المهارات التقنية واللغوية',
    
    // Skills Section
    'skills.title': 'المهارات التقنية',
    'skills.languages': 'لغات البرمجة',
    'skills.frameworks': 'الأطارات البرمجية والأدوات',
    'skills.databases': 'قواعد البيانات',
    'skills.specializations': 'التخصصات',
    'skills.spec.fullstack': 'تطوير الويب المتكامل',
    'skills.spec.bots': 'بوتات برمجية',
    'skills.spec.scraping': 'استخراج البيانات من الويب',
    'skills.spec.ui': 'تصميم واجهات المستخدم',
    
    // Experience Section
    'experience.title': 'الخبرة العملية',
    'experience.freelancer': 'مبرمج حر',
    'experience.period': '2023 - حتى الآن',
    'experience.desc1': 'تنفيذ مشاريع برمجية متكاملة لعملاء من مختلف الدول عبر الإنترنت',
    'experience.desc2': 'تطوير أنظمة ويب متقدمة ولوحات تحكم مخصصة',
    'experience.desc3': 'تصميم بوتات أوتوماتيكية لمهام مخصصة (إدارة البيانات، التواصل، الأرشفة، استخراج البيانات)',
    'experience.desc4': 'إنشاء منظومات مبيعات إلكترونية لإدارة نقاط البيع والفواتير',
    'experience.timeline.hobby.period': '2017 - 2023',
    'experience.timeline.hobby.title': 'البرمجة كهواية',
    'experience.timeline.hobby.desc': 'بناء مشاريع شخصية وتعلم تقنيات جديدة',
    'experience.timeline.pro.period': '2023 - حتى الآن',
    'experience.timeline.pro.title': 'مبرمج حر محترف',
    'experience.timeline.pro.desc': 'تقديم حلول عالية الجودة للعملاء حول العالم',
    
    // Projects Section
    'projects.title': 'المشاريع المميزة',
    'projects.travel.title': 'منظومة متكاملة لوكالات السفر والسياحة',
    'projects.travel.desc': 'نظام شامل يربط بين جميع خطوط الطيران في واجهة واحدة، يعرض تفاصيل شاملة عن المبيعات والحجوزات، مع نظام صلاحيات للمكاتب الفرعية وتتبع دقيق للتقارير اليومية.',
    'projects.travel.feature1': 'ربط متعدد لخطوط الطيران',
    'projects.travel.feature2': 'نظام صلاحيات متقدم',
    'projects.travel.feature3': 'تتبع الحجوزات الفوري',
    'projects.travel.feature4': 'نظام تقارير شامل',
    
    // Soft Skills
    'softskills.title': 'المهارات الشخصية',
    'softskills.analytical': 'التفكير التحليلي وحل المشكلات',
    'softskills.time': 'إدارة الوقت وتنظيم المهام',
    'softskills.learning': 'سرعة التعلم والتكيف',
    'softskills.teamwork': 'العمل الجماعي والتواصل الفعال',
    
    // Languages
    'languages.title': 'اللغات',
    'languages.arabic': 'العربية',
    'languages.arabic.level': 'اللغة الأم',
    'languages.english': 'الإنجليزية',
    'languages.english.level': 'ممتازة (كتابة ومحادثة)',
    
    // Contact Section
    'contact.title': 'تواصل معي',
    'contact.subtitle': 'لديك مشروع في ذهنك؟ لنعمل معاً!',
    'contact.name': 'اسمك',
    'contact.email': 'بريدك الإلكتروني',
    'contact.message': 'رسالتك',
    'contact.send': 'إرسال الرسالة',
    'contact.sending': 'جاري الإرسال...',
    'contact.email.label': 'البريد الإلكتروني',
    'contact.phone.label': 'الهاتف',
    'contact.location.label': 'الموقع',
    'contact.available': 'متاح للعمل الحر',
    'contact.available.desc': 'أنا متاح حالياً لمشاريع العمل الحر والفرص الوظيفية بدوام كامل. لنبني شيئاً رائعاً معاً!',
    
    // Projects Additional
    'projects.featured': 'مشروع مميز',
    'projects.learnmore': 'معرفة المزيد',
    'projects.bots.title': 'بوتات برمجية',
    'projects.bots.desc': 'بوتات مخصصة لتيليجرام وديسكورد مع ميزات أتمتة متقدمة، إدارة البيانات، وقدرات استخراج البيانات من الويب.',
    'projects.ecommerce.title': 'منصات التجارة الإلكترونية',
    'projects.ecommerce.desc': 'أنظمة إدارة مبيعات متكاملة مع تكامل نقاط البيع، تتبع المخزون، وإنشاء الفواتير للشركات التجارية.',
    'projects.scraping.title': 'أدوات استخراج البيانات',
    'projects.scraping.desc': 'حلول متطورة لاستخراج البيانات من الويب لجمع البيانات، التحليل، والتقارير الآلية من مصادر متنوعة.',
    'projects.dashboards.title': 'لوحات التحكم الإدارية',
    'projects.dashboards.desc': 'لوحات تحكم بديهية مع تحليلات فورية، إدارة المستخدمين، وميزات تقارير شاملة.',
    
    // Stats
    'stats.years.coding': 'سنوات البرمجة',
    'stats.years.pro': 'سنوات احترافية',
    'stats.projects': 'مشاريع',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.made': 'صنع بـ',
    'footer.by': 'بواسطة خالد إبراهيم',
  },
};
