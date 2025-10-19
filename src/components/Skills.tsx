import React from 'react';
import { Code2, Database, Wrench, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Skills: React.FC = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      icon: Code2,
      title: t('skills.languages'),
      skills: [
        { name: 'Python', level: 95 },
        { name: 'JavaScript', level: 92 },
        { name: 'PHP', level: 90 },
        { name: 'C++', level: 70 },
        { name: 'TypeScript', level: 65 },
        { name: 'Lua', level: 65 },
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 95 },
      ],
    },
    {
      icon: Wrench,
      title: t('skills.frameworks'),
      skills: [
        { name: 'React', level: 70 },
        { name: 'Vue.js', level: 65 },
        { name: 'Node.js', level: 70 },
        { name: 'TailwindCSS', level: 65 },
        { name: 'FastAPI', level: 60 },
      ],
    },
    {
      icon: Database,
      title: t('skills.databases'),
      skills: [
        { name: 'MySQL', level: 90 },
        { name: 'MongoDB', level: 65 },
        { name: 'Firebase', level: 70 },
      ],
    },
  ];

  const specializations = [
    {
      icon: '🚀',
      title: t('skills.spec.fullstack'),
      description: 'Building complete web applications from frontend to backend',
    },
    {
      icon: '🤖',
      title: t('skills.spec.bots'),
      description: 'Creating intelligent bots for Telegram, Discord, and automation',
    },
    {
      icon: '🕷️',
      title: t('skills.spec.scraping'),
      description: 'Extracting and processing data from various web sources',
    },
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
          {t('skills.title')}
        </h2>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="glass p-6 rounded-lg hover-lift"
            >
              <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
                <div className="p-3 bg-primary-600 rounded-lg">
                  <category.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-primary-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Specializations */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-8 flex items-center justify-center space-x-3 rtl:space-x-reverse">
            <Sparkles className="text-primary-400" />
            <span>{t('skills.specializations')}</span>
            <Sparkles className="text-primary-400" />
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {specializations.map((spec, index) => (
              <div
                key={index}
                className="glass p-6 rounded-lg hover-lift text-center group"
              >
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {spec.icon}
                </div>
                <h4 className="text-lg font-bold mb-2 text-slate-200">{spec.title}</h4>
                <p className="text-sm text-slate-400">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center mb-8">{t('softskills.title')}</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              t('softskills.analytical'),
              t('softskills.time'),
              t('softskills.learning'),
              t('softskills.teamwork'),
            ].map((skill, index) => (
              <div
                key={index}
                className="glass p-4 rounded-lg text-center hover:bg-primary-600/20 transition-colors duration-300"
              >
                <p className="text-slate-300 font-medium">{skill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-16 glass p-8 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6">{t('languages.title')}</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🇱🇾</div>
              <p className="text-xl font-bold text-slate-200">{t('languages.arabic')}</p>
              <p className="text-primary-400">{t('languages.arabic.level')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🇬🇧</div>
              <p className="text-xl font-bold text-slate-200">{t('languages.english')}</p>
              <p className="text-primary-400">{t('languages.english.level')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
