import React from 'react';
import { Plane, CheckCircle, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Projects: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    t('projects.travel.feature1'),
    t('projects.travel.feature2'),
    t('projects.travel.feature3'),
    t('projects.travel.feature4'),
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
          {t('projects.title')}
        </h2>

        <div className="max-w-5xl mx-auto">
          {/* Featured Project */}
          <div className="glass rounded-lg overflow-hidden hover-lift">
            <div className="grid md:grid-cols-2">
              {/* Project Visual */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-12 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-lg animate-float"></div>
                  <div className="absolute bottom-10 right-10 w-24 h-24 border-4 border-white rounded-full" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-white rounded-lg animate-float" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <div className="relative z-10 text-center">
                  <Plane size={80} className="mx-auto mb-4 animate-float" />
                  <h3 className="text-2xl font-bold">{t('projects.travel.title')}</h3>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-8">
                <div className="mb-6">
                  <span className="px-3 py-1 bg-primary-600 rounded-full text-sm font-semibold">
                    {t('projects.featured')}
                  </span>
                </div>

                <p className="text-slate-300 mb-6 leading-relaxed">
                  {t('projects.travel.desc')}
                </p>

                <div className="space-y-3 mb-6">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 rtl:space-x-reverse"
                    >
                      <CheckCircle className="text-primary-400 flex-shrink-0" size={20} />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {['Python', 'React', 'MySQL', 'API Integration', 'Real-time'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-700 rounded-lg text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-semibold transition-colors duration-300"
                >
                  <span>{t('projects.learnmore')}</span>
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Additional Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Bot Development */}
            <div className="glass p-6 rounded-lg hover-lift">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-3">{t('projects.bots.title')}</h3>
              <p className="text-slate-400 mb-4">
                {t('projects.bots.desc')}
              </p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'Telegram API', 'Discord.py', 'Automation'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* E-commerce Systems */}
            <div className="glass p-6 rounded-lg hover-lift">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-bold mb-3">{t('projects.ecommerce.title')}</h3>
              <p className="text-slate-400 mb-4">
                {t('projects.ecommerce.desc')}
              </p>
              <div className="flex flex-wrap gap-2">
                {['PHP', 'MySQL', 'JavaScript', 'POS Integration'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Web Scraping */}
            <div className="glass p-6 rounded-lg hover-lift">
              <div className="text-4xl mb-4">🕷️</div>
              <h3 className="text-xl font-bold mb-3">{t('projects.scraping.title')}</h3>
              <p className="text-slate-400 mb-4">
                {t('projects.scraping.desc')}
              </p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'BeautifulSoup', 'Selenium', 'Data Analysis'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Custom Dashboards */}
            <div className="glass p-6 rounded-lg hover-lift">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">{t('projects.dashboards.title')}</h3>
              <p className="text-slate-400 mb-4">
                {t('projects.dashboards.desc')}
              </p>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Charts.js', 'Firebase'].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
