import React, { useState, useEffect, useRef, ErrorBoundary } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { recommendationArticles, trendingArticles, educationArticles } from './data.js';

gsap.registerPlugin(ScrollTrigger);

// Error Boundary Component
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong</h1>
            <p className="text-slate-600 mb-4">An unexpected error occurred</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// GSAP Timeline untuk animasi kompleks
const createTimeline = () => {
  return gsap.timeline();
};

// --- ICONS dengan Animasi GSAP ---
const ChevronDownIcon = () => {
  const iconRef = useRef(null);
  
  useEffect(() => {
    const icon = iconRef.current;
    if (icon) {
      const handleMouseEnter = () => {
        gsap.to(icon, { rotation: 180, duration: 0.3, ease: "power2.out" });
      };
      const handleMouseLeave = () => {
        gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
      };
      
      icon.addEventListener('mouseenter', handleMouseEnter);
      icon.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        icon.removeEventListener('mouseenter', handleMouseEnter);
        icon.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <svg ref={iconRef} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 text-slate-600 cursor-pointer" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
};

const BookmarkIcon = () => {
  const iconRef = useRef(null);
  
  useEffect(() => {
    const icon = iconRef.current;
    if (icon) {
      const handleMouseEnter = () => {
        gsap.to(icon, { 
          scale: 1.2, 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "back.out(1.7)" 
        });
      };
      const handleMouseLeave = () => {
        gsap.to(icon, { 
          scale: 1, 
          color: "#94A3B8", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      icon.addEventListener('mouseenter', handleMouseEnter);
      icon.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        icon.removeEventListener('mouseenter', handleMouseEnter);
        icon.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <svg ref={iconRef} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  );
};

const BuletinLogo = () => {
  const logoRef = useRef(null);
  const letterRef = useRef(null);
  
  useEffect(() => {
    const logo = logoRef.current;
    const letter = letterRef.current;
    
    if (logo && letter) {
      // Animasi hover untuk logo
      const handleMouseEnter = () => {
        gsap.to(letter, { 
          rotation: 360, 
          scale: 1.1, 
          duration: 0.6, 
          ease: "back.out(1.7)" 
        });
        gsap.to(logo, { 
          scale: 1.05, 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(letter, { 
          rotation: 0, 
          scale: 1, 
          duration: 0.4, 
          ease: "power2.out" 
        });
        gsap.to(logo, { 
          scale: 1, 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      logo.addEventListener('mouseenter', handleMouseEnter);
      logo.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        logo.removeEventListener('mouseenter', handleMouseEnter);
        logo.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <div ref={logoRef} className="flex items-center gap-2 cursor-pointer">
      <div ref={letterRef} className="bg-blue-600 text-white font-bold text-xl w-9 h-9 flex items-center justify-center rounded-lg">
        B
      </div>
      <span className="text-2xl font-bold text-slate-800">Buletin.co</span>
  </div>
);
};

// --- COMPONENTS ---
const Header = () => {
  const headerRef = useRef(null);
  
  useEffect(() => {
    const header = headerRef.current;
    if (header) {
      // Animasi sticky header dengan scroll - menggunakan window scroll
      let lastScrollY = window.scrollY;
      
      const handleScroll = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down
          gsap.to(header, { 
            y: -100, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        } else {
          // Scrolling up
          gsap.to(header, { 
            y: 0, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        }
        
        lastScrollY = currentScrollY;
      };
      
      window.addEventListener('scroll', handleScroll);
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);
  
  return (
    <header 
      ref={headerRef}
      className="bg-white/90 backdrop-blur-lg p-4 sm:px-6 lg:px-8 flex justify-between items-center border-b border-slate-200/80 sticky top-0 z-20 shadow-sm"
    >
    <div className="flex items-center space-x-6">
      <BuletinLogo />
        <div className="hidden md:flex items-center text-sm font-medium bg-slate-100 p-1 rounded-lg">
          <button className="px-3 py-1 bg-white rounded-md shadow-sm text-blue-600 hover:scale-105 transition-transform duration-200">
            Reading
          </button>
          <button className="px-3 py-1 text-slate-600 hover:text-blue-600 transition-colors duration-200">
            Start Writing
          </button>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="w-9 h-9 bg-blue-100 text-blue-700 font-bold rounded-full text-sm flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer">
          P
    </div>
        <button className="hidden sm:flex items-center text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200">
          <span>Prayoga N.P.</span>
        <ChevronDownIcon />
      </button>
    </div>
  </header>
);
};

const CategoryPill = ({ children, icon, className, color = "blue" }) => {
  const pillRef = useRef(null);
  const iconRef = useRef(null);
  const glowRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  // Color schemes untuk setiap kategori
  const colorSchemes = {
    finance: {
      bg: "bg-gradient-to-br from-green-50 to-emerald-100",
      border: "border-green-300",
      text: "text-green-800",
      icon: "text-green-600",
      glow: "shadow-green-500/50",
      hoverBg: "hover:from-green-100 hover:to-emerald-200"
    },
    crypto: {
      bg: "bg-gradient-to-br from-orange-50 to-amber-100",
      border: "border-orange-300",
      text: "text-orange-800",
      icon: "text-orange-600",
      glow: "shadow-orange-500/50",
      hoverBg: "hover:from-orange-100 hover:to-amber-200"
    },
    blockchain: {
      bg: "bg-gradient-to-br from-purple-50 to-violet-100",
      border: "border-purple-300",
      text: "text-purple-800",
      icon: "text-purple-600",
      glow: "shadow-purple-500/50",
      hoverBg: "hover:from-purple-100 hover:to-violet-200"
    },
    startup: {
      bg: "bg-gradient-to-br from-blue-50 to-cyan-100",
      border: "border-blue-300",
      text: "text-blue-800",
      icon: "text-blue-600",
      glow: "shadow-blue-500/50",
      hoverBg: "hover:from-blue-100 hover:to-cyan-200"
    },
    global: {
      bg: "bg-gradient-to-br from-teal-50 to-cyan-100",
      border: "border-teal-300",
      text: "text-teal-800",
      icon: "text-teal-600",
      glow: "shadow-teal-500/50",
      hoverBg: "hover:from-teal-100 hover:to-cyan-200"
    },
    metaverse: {
      bg: "bg-gradient-to-br from-pink-50 to-rose-100",
      border: "border-pink-300",
      text: "text-pink-800",
      icon: "text-pink-600",
      glow: "shadow-pink-500/50",
      hoverBg: "hover:from-pink-100 hover:to-rose-200"
    }
  };
  
  const scheme = colorSchemes[color] || colorSchemes.finance;
  
  useEffect(() => {
    // Delay untuk memastikan DOM sudah siap
    const timer = setTimeout(() => {
      const pill = pillRef.current;
      const icon = iconRef.current;
      const glow = glowRef.current;
      
      if (!pill || !icon) {
        console.warn('CategoryPill: Missing required elements', { pill: !!pill, icon: !!icon });
        setHasError(true);
        return;
      }
      
      setIsLoaded(true);
      
      // Set initial state untuk mencegah flash
      gsap.set(pill, { opacity: 0, y: 20, scale: 0.8 });
      gsap.set(icon, { opacity: 0, rotation: -180, scale: 0.5 });
      
      // Initial animation saat component mount dengan stagger berdasarkan color
      const delay = Math.min(Object.keys(colorSchemes).indexOf(color) * 0.05, 0.3); // Reduced delay
      
      gsap.to(pill, { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        rotation: 0, 
        duration: 0.6, 
        ease: "back.out(1.7)", 
        delay: delay 
      });
      
      gsap.to(icon, {
        opacity: 1, 
        rotation: 0, 
        scale: 1, 
        duration: 0.8, 
        ease: "back.out(1.7)", 
        delay: delay + 0.1 
      });
      
      // Floating particles animation dengan error handling
      const particles = pill.querySelectorAll('.floating-particle');
      if (particles.length > 0) {
        particles.forEach((particle, index) => {
          gsap.set(particle, { opacity: 0, scale: 0 });
          gsap.to(particle, {
            opacity: 1, 
            scale: 1, 
            duration: 0.5, 
            ease: "back.out(1.7)", 
            delay: delay + 0.2 + (index * 0.05) 
          });
        });
      }
      
      const handleMouseEnter = () => {
        // Main card animation
        gsap.to(pill, { 
          y: -12, 
          scale: 1.08, 
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(59, 130, 246, 0.1)`,
          duration: 0.4, 
          ease: "power3.out" 
        });
        
        // Icon animation dengan bounce effect
        gsap.to(icon, { 
          scale: 1.3, 
          rotation: 10, 
          duration: 0.3, 
          ease: "back.out(2)" 
        });
        
        // Glow effect
        if (glow) {
          gsap.to(glow, {
            opacity: 1,
            scale: 1.2,
            duration: 0.3,
            ease: "power2.out"
          });
        }
        
        // Pulse animation untuk icon
        gsap.to(icon, {
          scale: 1.4,
          duration: 0.6,
          ease: "power2.inOut",
          yoyo: true,
          repeat: 1
        });
        
        // Shine effect
        const shine = pill.querySelector('.shine-effect');
        if (shine) {
          gsap.set(shine, { x: '-100%' });
          gsap.to(shine, {
            x: '100%',
            duration: 0.8,
            ease: "power2.out"
          });
        }
        
        // Animated border
        const border = pill.querySelector('.animated-border');
        if (border) {
          gsap.to(border, {
            opacity: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        }
        
        // Special effects berdasarkan kategori
        if (color === 'crypto') {
          // Bitcoin effect - rotation
          gsap.to(icon, {
            rotation: 360,
            duration: 1,
            ease: "power2.inOut"
          });
        } else if (color === 'finance') {
          // Money effect - scale pulse
          gsap.to(icon, {
            scale: 1.5,
            duration: 0.3,
            ease: "power2.out",
            yoyo: true,
            repeat: 2
          });
        } else if (color === 'blockchain') {
          // Chain effect - link animation
          gsap.to(icon, {
            y: -5,
            duration: 0.2,
            ease: "power2.out",
            yoyo: true,
            repeat: 3
          });
        } else if (color === 'startup') {
          // Rocket effect - launch animation
          gsap.to(icon, {
            y: -10,
            scale: 1.2,
            duration: 0.4,
            ease: "power2.out",
            yoyo: true,
            repeat: 1
          });
        } else if (color === 'global') {
          // Globe effect - rotation
          gsap.to(icon, {
            rotation: 180,
            duration: 0.6,
            ease: "power2.out"
          });
        } else if (color === 'metaverse') {
          // VR effect - 3D rotation
          gsap.to(icon, {
            rotationX: 360,
            rotationY: 180,
            duration: 0.8,
            ease: "power2.out"
          });
        }
      };
      
      const handleMouseLeave = () => {
        gsap.to(pill, { 
          y: 0, 
          scale: 1, 
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          duration: 0.4, 
          ease: "power2.out" 
        });
        
        gsap.to(icon, { 
          scale: 1, 
          rotation: 0, 
          duration: 0.4, 
          ease: "power2.out" 
        });
        
        if (glow) {
          gsap.to(glow, {
            opacity: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        }
      };
      
      const handleClick = () => {
        // Click animation dengan ripple effect
        gsap.to(icon, {
          scale: 1.5,
          duration: 0.1,
          ease: "power2.out",
          yoyo: true,
          repeat: 1
        });
        
        // Ripple effect dengan warna sesuai kategori
        const rippleColor = scheme.icon.replace('text-', '').replace('-600', '');
        gsap.fromTo(pill, 
          { boxShadow: `0 0 0 0 rgba(59, 130, 246, 0.4)` },
          { 
            boxShadow: `0 0 0 20px rgba(59, 130, 246, 0)`,
            duration: 0.6,
            ease: "power2.out"
          }
        );
        
        // Special click effects berdasarkan kategori
        if (color === 'crypto') {
          // Bitcoin click - sparkle effect
          gsap.to(icon, {
            rotation: 720,
            duration: 0.8,
            ease: "power2.out"
          });
        } else if (color === 'finance') {
          // Money click - cash flow effect
          gsap.to(icon, {
            y: -15,
            scale: 1.3,
            duration: 0.3,
            ease: "back.out(1.7)",
            yoyo: true,
            repeat: 1
          });
        } else if (color === 'blockchain') {
          // Chain click - link break effect
          gsap.to(icon, {
            scale: 1.4,
            rotation: 10,
            duration: 0.2,
            ease: "power2.out",
            yoyo: true,
            repeat: 2
          });
        } else if (color === 'startup') {
          // Rocket click - launch effect
          gsap.to(icon, {
            y: -20,
            scale: 1.5,
            duration: 0.4,
            ease: "power2.out"
          });
        } else if (color === 'global') {
          // Globe click - world spin effect
          gsap.to(icon, {
            rotation: 360,
            scale: 1.3,
            duration: 0.6,
            ease: "power2.out"
          });
        } else if (color === 'metaverse') {
          // VR click - 3D flip effect
          gsap.to(icon, {
            rotationX: 360,
            rotationY: 360,
            scale: 1.4,
            duration: 0.8,
            ease: "power2.out"
          });
        }
      };
      
      pill.addEventListener('mouseenter', handleMouseEnter);
      pill.addEventListener('mouseleave', handleMouseLeave);
      pill.addEventListener('click', handleClick);
      
      return () => {
        if (pill) {
          pill.removeEventListener('mouseenter', handleMouseEnter);
          pill.removeEventListener('mouseleave', handleMouseLeave);
          pill.removeEventListener('click', handleClick);
        }
      };
    }, 50); // Small delay untuk memastikan DOM ready
    
    return () => {
      clearTimeout(timer);
    };
  }, [color]);
  
  return (
    <div 
      ref={pillRef}
      className={`relative flex items-center justify-center sm:justify-start p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 glow-effect ripple magnetic ${scheme.bg} ${scheme.border} ${scheme.hoverBg} ${isLoaded ? 'loaded' : ''} ${hasError ? 'error' : ''} ${className}`}
    >
      {/* Gradient overlay untuk efek depth */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
      
      {/* Glow effect background */}
      <div 
        ref={glowRef}
        className={`absolute inset-0 rounded-2xl opacity-0 ${scheme.glow} shadow-2xl`}
        style={{ background: `radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)` }}
      />
      
      {/* Icon dengan animasi dan efek khusus */}
      <div ref={iconRef} className={`relative z-10 text-3xl mr-4 ${scheme.icon} transition-all duration-300 icon-bounce`}>
        {hasError ? '⚠️' : icon}
        {/* Icon glow effect */}
        <div className="absolute inset-0 rounded-full bg-current opacity-20 blur-sm scale-150" />
        {/* Icon shadow untuk depth */}
        <div className="absolute inset-0 rounded-full bg-current opacity-10 blur-md scale-200" />
      </div>
      
      {/* Text dengan efek shadow dan gradient */}
      <span className={`relative z-10 font-bold text-lg ${scheme.text} transition-all duration-300 drop-shadow-sm`}>
        {hasError ? 'Error Loading' : children}
        {/* Text glow effect */}
        <div className="absolute inset-0 bg-current opacity-5 blur-sm" />
      </span>
      
      {/* Decorative elements dengan animasi */}
      <div className="floating-particle absolute top-2 right-2 w-2 h-2 bg-white/40 rounded-full" />
      <div className="floating-particle absolute bottom-2 left-2 w-1 h-1 bg-white/30 rounded-full" style={{ animationDelay: '0.5s' }} />
      <div className="floating-particle absolute top-1/2 right-4 w-1 h-1 bg-white/20 rounded-full" style={{ animationDelay: '1s' }} />
      <div className="floating-particle absolute top-1/4 left-2 w-1 h-1 bg-white/25 rounded-full" style={{ animationDelay: '2s' }} />
      <div className="floating-particle absolute bottom-1/4 right-2 w-1 h-1 bg-white/35 rounded-full" style={{ animationDelay: '1.5s' }} />
      
      {/* Animated border */}
      <div className="animated-border absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300" />
      
      {/* Shine effect */}
      <div className="shine-effect absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full transition-transform duration-1000" />
      
      {/* Additional visual effects */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {/* Category-specific decorative elements */}
      {color === 'crypto' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-orange-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-orange-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-orange-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-orange-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
      {color === 'finance' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-green-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-green-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-green-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-green-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
      {color === 'blockchain' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-purple-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-purple-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
      {color === 'startup' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-blue-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-blue-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-blue-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
      {color === 'global' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-teal-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-teal-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-teal-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-teal-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
      {color === 'metaverse' && (
        <>
          <div className="absolute top-1 right-1 w-1 h-1 bg-pink-400 rounded-full animate-pulse" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-pink-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-1 w-1 h-1 bg-pink-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/4 right-2 w-1 h-1 bg-pink-100 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        </>
      )}
  </div>
);
};

const RecommendationCard = ({ number, author, title, date, readTime, className }) => {
  const cardRef = useRef(null);
  const numberRef = useRef(null);
  const titleRef = useRef(null);
  
  useEffect(() => {
    const card = cardRef.current;
    const number = numberRef.current;
    const title = titleRef.current;
    
    if (card && number && title) {
      const handleMouseEnter = () => {
        gsap.to(card, { 
          scale: 1.02, 
          y: -5, 
          backgroundColor: "rgba(248, 250, 252, 0.8)",
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(number, { 
          scale: 1.1, 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "back.out(1.7)" 
        });
        gsap.to(title, { 
          color: "#3B82F6", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      const handleMouseLeave = () => {
        gsap.to(card, { 
          scale: 1, 
          y: 0, 
          backgroundColor: "transparent",
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(number, { 
          scale: 1, 
          color: "#CBD5E1", 
          duration: 0.3, 
          ease: "power2.out" 
        });
        gsap.to(title, { 
          color: "#0F172A", 
          duration: 0.3, 
          ease: "power2.out" 
        });
      };
      
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);
  
  return (
    <div 
      ref={cardRef}
      className={`flex items-start space-x-4 group p-4 rounded-xl transition-all duration-300 cursor-pointer ${className}`}
    >
      <div ref={numberRef} className="text-4xl font-bold text-slate-200 mt-1">{number}</div>
    <div>
        <div className="text-sm font-semibold flex items-center gap-2 text-slate-800">
          <div className="w-5 h-5 bg-slate-300 rounded-full"></div> 
          {author}
      </div>
        <h3 ref={titleRef} className="text-lg font-bold mt-1 text-slate-900 transition-colors duration-300">
          {title}
        </h3>
        <div className="text-sm text-slate-500 mt-2">{date} &middot; {readTime}</div>
    </div>
  </div>
);
};

const ArticleCard = React.forwardRef(({ imageUrl, title, small, className }, ref) => {
    const cardRef = useRef(null);
    const imageRef = useRef(null);
    const titleRef = useRef(null);
    const buttonRef = useRef(null);

    // GSAP Hover Animation
    useEffect(() => {
        const card = cardRef.current;
        const image = imageRef.current;
        const title = titleRef.current;
        const button = buttonRef.current;
        
        if (card && image && title && button) {
            const handleMouseEnter = () => {
                gsap.to(card, { 
                    y: -12, 
                    scale: 1.02,
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', 
                    duration: 0.4, 
                    ease: 'power3.out' 
                });
                gsap.to(image, { 
                    scale: 1.1, 
                    duration: 0.6, 
                    ease: 'power2.out' 
                });
                gsap.to(title, { 
                    color: '#3B82F6', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
                gsap.to(button, { 
                    scale: 1.05, 
                    duration: 0.3, 
                    ease: 'back.out(1.7)' 
                });
            };
            
            const handleMouseLeave = () => {
                gsap.to(card, { 
                    y: 0, 
                    scale: 1,
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', 
                    duration: 0.4, 
                    ease: 'power3.out' 
                });
                gsap.to(image, { 
                    scale: 1, 
                    duration: 0.6, 
                    ease: 'power2.out' 
                });
                gsap.to(title, { 
                    color: '#0F172A', 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
                gsap.to(button, { 
                    scale: 1, 
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            };

            card.addEventListener('mouseenter', handleMouseEnter);
            card.addEventListener('mouseleave', handleMouseLeave);

            return () => {
                card.removeEventListener('mouseenter', handleMouseEnter);
                card.removeEventListener('mouseleave', handleMouseLeave);
            };
        }
    }, []);

    return (
      <div ref={cardRef} className={`flex flex-col group ${className} bg-white rounded-xl border border-slate-200/60 shadow-sm transition-all duration-300 overflow-hidden`}>
        <div className="overflow-hidden rounded-t-xl">
          <img 
            ref={imageRef}
            src={imageUrl} 
            alt={title} 
            className="w-full h-44 object-cover transition-transform duration-500 ease-out" 
            onError={(e) => {
              e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPgo=';
            }}
          />
    </div>
        <div className="p-5 flex flex-col flex-grow">
            <h3 ref={titleRef} className={`font-bold ${small ? 'text-base' : 'text-lg'} text-slate-800 transition-colors duration-300`}>
              {title}
            </h3>
            {!small && (
              <p className="text-sm text-slate-500 mt-2 flex-grow line-clamp-2">
                Platform digital untuk berbagi wawasan dan cerita yang berarti.
              </p>
            )}
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
              <button 
                ref={buttonRef}
                className="text-sm font-semibold text-blue-600 hover:underline transition-all duration-200"
              >
                Baca Selengkapnya
              </button>
      <BookmarkIcon />
            </div>
    </div>
  </div>
);
});

const Footer = () => {
  const footerRef = useRef(null);
  
  useEffect(() => {
    const footer = footerRef.current;
    if (footer) {
      // Animasi slide in footer saat scroll dengan error handling
      ScrollTrigger.create({
        trigger: footer,
        start: "top 90%",
        end: "bottom bottom",
        onEnter: () => {
          gsap.fromTo(footer, 
            { y: 100, opacity: 0 }, 
            { 
              y: 0, 
              opacity: 1, 
              duration: 0.8, 
              ease: "power3.out" 
            }
          );
        }
      });
    }
  }, []);
  
  return (
    <footer ref={footerRef} className="bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2 md:col-span-2 lg:col-span-1 mb-6 md:mb-0">
            <BuletinLogo />
            <p className="text-slate-600 text-sm mt-4">Platform digital untuk berbagi wawasan, ide, dan cerita yang berarti.</p>
          </div>
          <div className="col-span-2 md:col-span-4 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-slate-800 text-base mb-4">Halaman</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Beranda</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Harga</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Blog</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Demo</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base mb-4">Layanan</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Platform</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Integrasi</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base mb-4">Sumber Daya</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Panduan</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Tutorial</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Dokumentasi</a></li>
              </ul>
            </div>
          <div>
              <h3 className="font-bold text-slate-800 text-base mb-4">Perusahaan</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Tentang</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Karir</a></li>
                <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm transition-colors duration-200">Privasi</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="text-center text-slate-400 mt-16 border-t border-slate-200 pt-8 text-sm">
          © {new Date().getFullYear()} Buletin.co. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
};


// --- MAIN APP COMPONENT ---
function App() {
  const ARTICLES_PER_PAGE = 4;
  const [visibleArticles, setVisibleArticles] = useState(ARTICLES_PER_PAGE);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const mainRef = useRef(null);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    // Delay untuk memastikan semua elements sudah di-render
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        // Hero Section Animations dengan error handling
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const categoryPills = document.querySelectorAll('.category-pill');
        
        if (heroTitle) {
          gsap.fromTo(heroTitle, 
            { opacity: 0, y: -30, scale: 0.9 }, 
            { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
          );
        }
        
        if (heroSubtitle) {
          gsap.fromTo(heroSubtitle, 
            { opacity: 0, y: -20 }, 
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 }
          );
        }
        
        if (categoryPills.length > 0) {
          gsap.fromTo(categoryPills, 
            { opacity: 0, y: 30, scale: 0.8, rotation: 5 }, 
            { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(1.7)', delay: 0.8 }
          );
        }

      // Simple animation untuk recommendation cards
      const recommendationCards = document.querySelectorAll('.recommendation-card');
      if (recommendationCards.length > 0) {
        // Set cards visible immediately
        recommendationCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk trending cards
      const trendingCards = document.querySelectorAll('.trending-card');
      if (trendingCards.length > 0) {
        // Set cards visible immediately
        trendingCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Simple animation untuk education cards
      const educationCards = document.querySelectorAll('.education-card');
      if (educationCards.length > 0) {
        // Set cards visible immediately
        educationCards.forEach(card => {
          card.style.setProperty('opacity', '1', 'important');
          card.style.setProperty('transform', 'translateY(0)', 'important');
          card.style.setProperty('visibility', 'visible', 'important');
          card.style.setProperty('display', 'block', 'important');
        });
      }

      // Parallax effect untuk background (dihapus karena element tidak ada)
      // gsap.to('.hero-bg', {
      //   scrollTrigger: {
      //     trigger: 'body',
      //     start: 'top top',
      //     end: 'bottom bottom',
      //     scrub: 1
      //   },
      //   y: -100,
      //   ease: 'none'
      // });

      }, mainRef);
      return () => ctx.revert();
    }, 100); // Delay untuk memastikan DOM ready
    
    // Set loading to false setelah animations selesai
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    // Fallback untuk memastikan cards muncul
    const fallbackTimer = setTimeout(() => {
      const allCards = document.querySelectorAll('.recommendation-card, .trending-card, .education-card');
      allCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.visibility = 'visible';
        card.style.display = 'block';
        card.classList.add('gsap-animated');
      });
    }, 1000);
    
    // Fallback kedua yang lebih agresif
    const aggressiveFallbackTimer = setTimeout(() => {
      const allCards = document.querySelectorAll('.recommendation-card, .trending-card, .education-card');
      allCards.forEach(card => {
        card.style.setProperty('opacity', '1', 'important');
        card.style.setProperty('transform', 'translateY(0)', 'important');
        card.style.setProperty('visibility', 'visible', 'important');
        card.style.setProperty('display', 'block', 'important');
      });
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(loadingTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(aggressiveFallbackTimer);
    };
  }, []);

  const handleLoadMore = () => {
    // Animasi button saat diklik
    if (loadMoreRef.current) {
      gsap.to(loadMoreRef.current, {
        scale: 0.95,
        duration: 0.1,
        ease: "power2.out",
        yoyo: true,
        repeat: 1
      });
    }
    
    setVisibleArticles(prev => prev + ARTICLES_PER_PAGE);
    
    // Animasi untuk card baru yang dimuat
    setTimeout(() => {
      const newCards = document.querySelectorAll('.education-card');
      if (newCards.length > 0) {
        gsap.from(newCards, {
          opacity: 0,
          y: 30,
          scale: 0.9,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out'
        });
      }
    }, 100);
  };

  const hasMoreArticles = visibleArticles < educationArticles.length;

  if (hasError) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong</h1>
          <p className="text-slate-600 mb-4">Unable to load the application</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 font-sans" ref={mainRef}>
      {isLoading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      )}
      <Header />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">
        <section className="mt-4 text-center sm:text-left">
          <h1 className={`hero-title text-3xl lg:text-5xl font-bold text-slate-800 ${!isLoading ? 'loaded' : ''}`}>Good to see you, Prayoga!</h1>
          <p className={`hero-subtitle text-slate-500 mt-3 max-w-xl mx-auto sm:mx-0 ${!isLoading ? 'loaded' : ''}`}>Stay updated with the latest posts from your favorite buletins.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
            <CategoryPill icon="💰" className="category-pill" color="finance">Finanzas</CategoryPill>
            <CategoryPill icon="₿" className="category-pill" color="crypto">Crypto</CategoryPill>
            <CategoryPill icon="🔗" className="category-pill" color="blockchain">Blockchain</CategoryPill>
            <CategoryPill icon="🚀" className="category-pill" color="startup">Startups</CategoryPill>
            <CategoryPill icon="🌍" className="category-pill" color="global">Global</CategoryPill>
            <CategoryPill icon="🥽" className="category-pill" color="metaverse">Metaverse</CategoryPill>
          </div>
        </section>
        <hr className="my-12 lg:my-16 border-slate-200" />
        <section id="recommendation-section">
          <h2 className={`text-2xl lg:text-3xl font-bold text-slate-800 mb-8 ${!isLoading ? 'loaded' : ''}`}>Recommendation</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
            {recommendationArticles.map(rec => <RecommendationCard key={rec.number} {...rec} className="recommendation-card" />)}
          </div>
        </section>
        <hr className="my-12 lg:my-16 border-slate-200" />
        <section id="trending-section">
          <div className="flex justify-between items-center mb-8">
            <h2 className={`text-2xl lg:text-3xl font-bold text-slate-800 ${!isLoading ? 'loaded' : ''}`}>Trending</h2>
            <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">Ver más noticias &gt;</a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {trendingArticles.map(article => <ArticleCard key={article.id} {...article} className="trending-card" />)}
          </div>
        </section>
        <hr className="my-12 lg:my-16 border-slate-200" />
        <section id="education-section">
          <div className="flex justify-between items-center mb-8">
            <h2 className={`text-2xl lg:text-3xl font-bold text-slate-800 ${!isLoading ? 'loaded' : ''}`}>Educación</h2>
            <a href="#" className="text-blue-600 font-semibold text-sm hover:underline">Ver más noticias &gt;</a>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {educationArticles.slice(0, visibleArticles).map(article => (
              <ArticleCard key={article.id} {...article} small className="education-card" />
            ))}
          </div>
          {hasMoreArticles && (
            <div className="text-center mt-12">
              <button 
                ref={loadMoreRef}
                onClick={handleLoadMore}
                className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 active:scale-95"
              >
                Muat Lebih Banyak
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

// Export dengan Error Boundary
export default function AppWithErrorBoundary() {
  return (
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}