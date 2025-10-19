import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.5)';
        ctx.fill();

        // Connect nearby particles
        particles.slice(i + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Typing animation for code
  const codeLines = [
    'const developer = {',
    '  name: "Khaled Ibrahim",',
    '  role: "Full Stack Developer",',
    '  experience: "7+ years",',
    '  passion: "Building innovative solutions",',
    '  skills: ["Python", "JavaScript", "PHP"],',
    '  location: "Tripoli, Libya"',
    '};',
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center md:text-left rtl:md:text-right animate-fade-in">
            <p className="text-primary-400 text-lg mb-4 font-medium">
              {t('hero.greeting')}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text">
              {t('hero.name')}
            </h1>
            <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 font-semibold">
              {t('hero.title')}
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl">
              {t('hero.subtitle')}
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start rtl:md:justify-end mb-8">
              <a
                href="#contact"
                className="px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-lg font-semibold transition-all duration-300 hover-lift"
              >
                {t('hero.cta.contact')}
              </a>
            </div>
          </div>

          {/* Right Side - Code Animation */}
          <div className="hidden md:block">
            <div className="glass rounded-lg p-6 font-mono text-sm" dir="ltr">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="space-y-2">
                {codeLines.map((line, index) => (
                  <div
                    key={index}
                    className="code-line"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="text-slate-500 select-none">{index + 1}</span>
                    <span className="ml-4 text-slate-300">{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
