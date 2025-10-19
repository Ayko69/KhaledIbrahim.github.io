import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-slate-400">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-lg hover-lift">
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="p-3 bg-primary-600 rounded-lg flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{t('contact.email.label')}</h3>
                  <a
                    href="mailto:malizimalizi1@gmail.com"
                    className="text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    malizimalizi1@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-lg hover-lift">
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="p-3 bg-primary-600 rounded-lg flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{t('contact.phone.label')}</h3>
                  <a
                    href="tel:+218910040163"
                    className="text-slate-400 hover:text-primary-400 transition-colors"
                    dir="ltr"
                  >
                    +218-91 004 0163
                  </a>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-lg hover-lift">
              <div className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="p-3 bg-primary-600 rounded-lg flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{t('contact.location.label')}</h3>
                  <p className="text-slate-400">Tripoli, Libya</p>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="glass p-6 rounded-lg border-2 border-primary-600">
              <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-lg font-bold">{t('contact.available')}</h3>
              </div>
              <p className="text-slate-400">
                {t('contact.available.desc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
