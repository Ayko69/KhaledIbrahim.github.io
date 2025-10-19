import React from 'react';
import { Briefcase, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Experience: React.FC = () => {
  const { t } = useLanguage();

  const responsibilities = [
    t('experience.desc1'),
    t('experience.desc2'),
    t('experience.desc3'),
    t('experience.desc4'),
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
          {t('experience.title')}
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="glass p-8 rounded-lg hover-lift">
            <div className="flex items-start space-x-4 rtl:space-x-reverse mb-6">
              <div className="p-4 bg-primary-600 rounded-lg flex-shrink-0">
                <Briefcase size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{t('experience.freelancer')}</h3>
                <p className="text-primary-400 font-semibold mb-4">{t('experience.period')}</p>
                
                <div className="space-y-3">
                  {responsibilities.map((resp, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 rtl:space-x-reverse"
                    >
                      <CheckCircle className="text-primary-400 flex-shrink-0 mt-1" size={20} />
                      <p className="text-slate-300">{resp}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline visualization */}
            <div className="mt-8 pt-8 border-t border-slate-700">
              <div className="relative">
                <div className="absolute left-0 rtl:left-auto rtl:right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-600 to-primary-400"></div>
                
                <div className="space-y-8 ml-8 rtl:ml-0 rtl:mr-8">
                  {/* Hobby Programming */}
                  <div className="relative">
                    <div className="absolute -left-10 rtl:-left-auto rtl:-right-10 top-0 w-4 h-4 bg-primary-400 rounded-full border-4 border-slate-900"></div>
                    <div className="glass p-4 rounded-lg">
                      <p className="text-sm text-primary-400 font-semibold">{t('experience.timeline.hobby.period')}</p>
                      <p className="text-slate-300 font-medium">{t('experience.timeline.hobby.title')}</p>
                      <p className="text-sm text-slate-400 mt-1">{t('experience.timeline.hobby.desc')}</p>
                    </div>
                  </div>

                  {/* Professional Work */}
                  <div className="relative">
                    <div className="absolute -left-10 rtl:-left-auto rtl:-right-10 top-0 w-4 h-4 bg-primary-600 rounded-full border-4 border-slate-900 animate-pulse"></div>
                    <div className="glass p-4 rounded-lg border-2 border-primary-600">
                      <p className="text-sm text-primary-400 font-semibold">{t('experience.timeline.pro.period')}</p>
                      <p className="text-slate-300 font-medium">{t('experience.timeline.pro.title')}</p>
                      <p className="text-sm text-slate-400 mt-1">{t('experience.timeline.pro.desc')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
