import React from 'react';
import { MapPin, Mail, Phone, GraduationCap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
          {t('about.title')}
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Profile Photo */}
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary-600 to-purple-600 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative glass rounded-3xl p-3 overflow-hidden">
                <img
                  src="/KhaledPF.jpeg"
                  alt="Khaled Ibrahim"
                  className="w-full max-w-sm rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 object-cover"
                  style={{ aspectRatio: '3/4', objectPosition: '50% 20%' }}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Profile Info */}
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              {t('about.description')}
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 rtl:space-x-reverse glass p-4 rounded-lg hover-lift">
                <MapPin className="text-primary-400 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-slate-400">{t('about.location')}</p>
                  <p className="text-slate-200 font-medium">Tripoli, Libya</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 rtl:space-x-reverse glass p-4 rounded-lg hover-lift">
                <Mail className="text-primary-400 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-slate-400">{t('about.email')}</p>
                  <a
                    href="mailto:malizimalizi1@gmail.com"
                    className="text-slate-200 font-medium hover:text-primary-400 transition-colors"
                  >
                    malizimalizi1@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 rtl:space-x-reverse glass p-4 rounded-lg hover-lift">
                <Phone className="text-primary-400 flex-shrink-0" size={24} />
                <div>
                  <p className="text-sm text-slate-400">{t('about.phone')}</p>
                  <a
                    href="tel:+218910040163"
                    className="text-slate-200 font-medium hover:text-primary-400 transition-colors"
                    dir="ltr"
                  >
                    +218-91 004 0163
                  </a>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="glass p-6 rounded-lg hover-lift mt-6">
              <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
                <div className="p-3 bg-primary-600 rounded-lg">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-xl font-bold">{t('about.education')}</h3>
              </div>

              <div className="space-y-3">
                <div className="border-l-4 rtl:border-l-0 rtl:border-r-4 border-primary-400 pl-4 rtl:pl-0 rtl:pr-4">
                  <p className="text-slate-300 font-semibold mb-1">
                    {t('about.education.current')}
                  </p>
                  <p className="text-slate-400 text-sm">
                    {t('about.education.previous')}
                  </p>
                </div>

                <div className="p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-slate-300 text-sm">
                    {t('about.education.description')}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-slate-800/50 rounded-lg hover-lift">
                <p className="text-3xl font-bold text-primary-400">7+</p>
                <p className="text-sm text-slate-400 mt-1">{t('stats.years.coding')}</p>
              </div>
              <div className="text-center p-4 bg-slate-800/50 rounded-lg hover-lift">
                <p className="text-3xl font-bold text-primary-400">3+</p>
                <p className="text-sm text-slate-400 mt-1">{t('stats.years.pro')}</p>
              </div>
              <div className="text-center p-4 bg-slate-800/50 rounded-lg hover-lift">
                <p className="text-3xl font-bold text-primary-400">50+</p>
                <p className="text-sm text-slate-400 mt-1">{t('stats.projects')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
