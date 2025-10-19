import React from 'react';
import { Heart, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 glass border-t border-slate-700">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-slate-400 text-sm text-center md:text-left rtl:md:text-right">
            <p>
              © {currentYear} Khaled Mohsen. {t('footer.rights')}
            </p>
            <p className="flex items-center justify-center md:justify-start rtl:md:justify-end space-x-1 rtl:space-x-reverse mt-1">
              <span>{t('footer.made')}</span>
              <Heart size={14} className="text-red-500 animate-pulse" />
              <span>{t('footer.by')}</span>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <a
              href="mailto:malizimalizi1@gmail.com"
              className="p-2 text-slate-400 hover:text-primary-400 transition-colors duration-300"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse text-sm">
            <a href="#home" className="text-slate-400 hover:text-primary-400 transition-colors">
              Home
            </a>
            <span className="text-slate-600">•</span>
            <a href="#about" className="text-slate-400 hover:text-primary-400 transition-colors">
              About
            </a>
            <span className="text-slate-600">•</span>
            <a href="#contact" className="text-slate-400 hover:text-primary-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
