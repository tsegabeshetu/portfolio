import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Sun, Menu, X, Download, Mail, MapPin, Phone, 
  ChevronUp, ExternalLink, Github, Linkedin, Facebook, 
  Send, Code2, Database, Layout, Server, Monitor, 
  Award, Briefcase, GraduationCap, ArrowRight, CheckCircle2,
  Terminal, Figma, PenTool
} from 'lucide-react';

// Blur Brown Powder Color Theme
const PRIMARY_HEX = '#c6a68e';
const THEME_COLOR = 'text-[#c6a68e]';
const THEME_BG = 'bg-[#c6a68e]';
const THEME_BORDER = 'border-[#c6a68e]';
const THEME_HOVER = 'hover:bg-[#b5957d]';

const USER_DATA = {
  name: "Tsegab",
  fullName: "Tsegab Eshetu",
  role: "Full-Stack Web Developer",
  location: "Debre Birhan, Ethiopia",
  experience: "3+ Years",
  availability: "Available Anytime",
  email: "tsegabeshetu515@gmail.com",
  socials: {
    github: "#", 
    linkedin: "#", 
    telegram: "https://t.me/tsegabeshetu",
    facebook: "https://web.facebook.com/liyafromheven",
    tiktok: "https://www.tiktok.com/@tseedit?is_from_webapp=1&sender_device=pc",
    whatsapp: "#" 
  }
};

const SKILLS = {
  frontend: [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'JavaScript', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'React.js', level: 85 },
    { name: 'Next.js', level: 80 },
    { name: 'Tailwind CSS', level: 90 },
  ],
  backend: [
    { name: 'Node.js', level: 80 },
    { name: 'Express.js', level: 85 },
    { name: 'REST APIs', level: 85 },
    { name: 'Git & GitHub', level: 85 },
  ],
  database: [
    { name: 'SQL', level: 75 },
    { name: 'Supabase', level: 80 },
    { name: 'MongoDB', level: 70 },
  ]
};

const PROJECTS = [
  {
    id: 1,
    title: 'EthioFreelancer',
    desc: 'A platform helping Ethiopians find freelance jobs and connect with employers.',
    tech: ['React', 'Next.js', 'Supabase'],
    category: 'Full Stack',
    liveUrl: 'https://talentry1.netlify.app',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Restaurant Platform',
    desc: 'Modern responsive restaurant website with online menu and reservations.',
    tech: ['HTML', 'Tailwind', 'JS'],
    category: 'Frontend',
    liveUrl: 'https://www.burgis-lech.at/en',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Crypto Dashboard',
    desc: 'Real-time cryptocurrency tracking dashboard with interactive charts.',
    tech: ['React', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    liveUrl: 'https://join.deriv.com/',
    githubUrl: '#',
    image: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=800&q=80'
  }
];

// Hook for Scroll Reveal Animation
const useScrollReveal = (options = { threshold: 0.1 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);
    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [options.threshold]);

  return [ref, isVisible];
};

// Hook for Animated Counters
const useCounter = (end, duration = 2000, isVisible = true) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);
  return count;
};

const SectionHeading = ({ title, subtitle }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`text-center md:text-left mb-16 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <span className={`text-sm font-bold uppercase tracking-[0.2em] ${THEME_COLOR} mb-3 block`}>{subtitle}</span>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white">{title}</h2>
    </div>
  );
};

const Card = ({ children, className = '' }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div 
      ref={ref} 
      className={`bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 md:p-8 hover:border-[#c6a68e]/50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
    >
      {children}
    </div>
  );
};

const SkillBar = ({ name, level }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-gray-300 text-sm">{name}</span>
        <span className={`text-sm font-bold ${THEME_COLOR}`}>{isVisible ? level : 0}%</span>
      </div>
      <div className="w-full bg-[#2a2a2a] rounded-full h-1.5 overflow-hidden">
        <div 
          className={`${THEME_BG} h-1.5 rounded-full transition-all duration-1500 ease-out relative`} 
          style={{ width: isVisible ? `${level}%` : '0%' }}
        >
            <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 blur-[2px]"></div>
        </div>
      </div>
    </div>
  );
};

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  // Enforce dark mode for premium feel
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll * 100);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 200) current = section;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const HeroSection = () => {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 lg:pb-0">
        {/* Abstract Background Blur */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#c6a68e] mix-blend-screen filter blur-[150px] opacity-10"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-[#c6a68e] mix-blend-screen filter blur-[120px] opacity-5"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
            
            {/* Left Content */}
            <div className="w-full lg:w-3/5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] border border-[#333] mb-8 animate-fade-in-down">
                <span className={`w-2 h-2 rounded-full ${THEME_BG} animate-pulse`}></span>
                <span className={`text-xs font-bold tracking-widest uppercase ${THEME_COLOR}`}>Available for freelance</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight animate-fade-in-up leading-[1.1]">
                Hi, I'm {USER_DATA.name} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
                  I build things for the web.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-fade-in-up animation-delay-300">
                I'm a passionate web developer specializing in building exceptional digital experiences with modern technologies. Merging strategy, aesthetics, and clean code.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 animate-fade-in-up animation-delay-500 mb-12">
                <a href="#projects" className={`px-8 py-4 rounded-lg ${THEME_BG} text-[#0a0a0a] font-bold text-lg ${THEME_HOVER} transition-all duration-300 flex items-center group`}>
                  View My Work <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#" className="px-8 py-4 rounded-lg bg-transparent text-white font-bold text-lg border border-[#333] hover:border-[#c6a68e] hover:text-[#c6a68e] transition-all duration-300 flex items-center">
                  <Download className="mr-2 w-5 h-5" /> Download CV
                </a>
              </div>

              {/* Tech Stack Mini Icons */}
              <div className="animate-fade-in-up animation-delay-700">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">Technologies I work with</p>
                <div className="flex justify-center lg:justify-start gap-4">
                  {[
                    {name: 'React', color: 'text-blue-400'}, 
                    {name: 'Next.js', color: 'text-white'}, 
                    {name: 'JS', color: 'text-yellow-400'},
                    {name: 'Tailwind', color: 'text-teal-400'}
                  ].map((tech, i) => (
                    <div key={i} className="w-12 h-12 rounded-xl bg-[#141414] border border-[#2a2a2a] flex items-center justify-center group hover:border-[#c6a68e] transition-colors cursor-pointer" title={tech.name}>
                       <Code2 className={`w-6 h-6 ${tech.color} group-hover:scale-110 transition-transform`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="w-full lg:w-2/5 flex justify-center lg:justify-end animate-fade-in">
              <div className="relative">
                {/* Decorative Elements */}
                <div className={`absolute -inset-4 rounded-full border border-dashed border-[#c6a68e]/30 animate-[spin_20s_linear_infinite]`}></div>
                <div className="absolute top-10 -left-10 bg-[#1a1a1a] border border-[#333] p-4 rounded-2xl shadow-xl z-20 hidden md:block">
                  <Terminal className={`w-6 h-6 ${THEME_COLOR} mb-2`} />
                  <p className="text-xs text-gray-400 font-mono">const dev = {'{'}</p>
                  <p className="text-xs text-white font-mono pl-4">name: "Tsegab",</p>
                  <p className="text-xs text-[#c6a68e] font-mono pl-4">role: "Full-Stack"</p>
                  <p className="text-xs text-gray-400 font-mono">{'}'};</p>
                </div>

                {/* Profile Picture Frame with new image */}
                <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-2 border-[#333] z-10 bg-[#141414] group">
                  <div className="absolute inset-0 bg-[#c6a68e] mix-blend-overlay opacity-15 z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                  <img 
                    src="ChatGPT Image Jul 9, 2026, 04_24_16 PM.png" 
                    alt="Tsegab Eshetu" 
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  };

  const StatsAndAboutSection = () => {
    const [statsRef, statsVisible] = useScrollReveal();
    return (
      <section id="about" className="py-24 relative bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* About Text */}
            <div className="lg:col-span-5">
              <SectionHeading subtitle="About Me" title="Passionate about digital solutions" />
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                With over {USER_DATA.experience} of dedicated learning and hands-on experience, I help businesses and individuals bring their ideas to life through clean, efficient, and user-friendly code.
              </p>
              <a href="#contact" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-white hover:text-[#c6a68e] transition-colors group">
                Learn More About Me <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>

            {/* Stats Bento Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6" ref={statsRef}>
              {[
                { icon: <Briefcase/>, value: '3+', label: 'Years Experience' },
                { icon: <Code2/>, value: '50+', label: 'Projects Completed' },
                { icon: <Award/>, value: '100%', label: 'Client Satisfaction' },
                { icon: <Monitor/>, value: '10+', label: 'Tech Mastered' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-4 hover:border-[#c6a68e]/40 transition-colors">
                  <div className={`p-3 rounded-xl bg-[#1a1a1a] ${THEME_COLOR}`}>
                    {stat.icon}
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-white mb-1">{statsVisible ? stat.value : '0'}</h3>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    );
  };

  const SkillsSection = () => (
    <section id="skills" className="py-24 relative bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <SectionHeading subtitle="My Skills" title="Technologies I Master" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 max-w-5xl mx-auto">
          {/* Column 1 */}
          <div>
             <h3 className="text-xl font-bold text-white mb-8 flex items-center"><Terminal className="mr-3 text-[#c6a68e]"/> Frontend & UI</h3>
             {SKILLS.frontend.slice(0, 4).map((skill, idx) => <SkillBar key={idx} {...skill} />)}
          </div>
          {/* Column 2 */}
          <div>
             <h3 className="text-xl font-bold text-white mb-8 flex items-center"><Server className="mr-3 text-[#c6a68e]"/> Backend & Database</h3>
             {SKILLS.backend.slice(0, 3).map((skill, idx) => <SkillBar key={idx} {...skill} />)}
             <SkillBar name="Next.js" level={80} />
          </div>
        </div>
      </div>
    </section>
  );

  const ProjectsSection = () => {
    return (
      <section id="projects" className="py-24 relative bg-[#0f0f11]">
        <div className="container mx-auto px-6">
          <SectionHeading subtitle="Featured Projects" title="Some of My Recent Work" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {PROJECTS.map((project) => (
              <Card key={project.id} className="group !p-0 overflow-hidden flex flex-col h-full bg-[#141414]">
                <div className="relative h-56 overflow-hidden bg-[#1a1a1a]">
                  <div className="absolute inset-0 bg-[#c6a68e]/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 text-xs font-bold bg-black/60 backdrop-blur-md text-white rounded-full border border-gray-700">{project.category}</span>
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#c6a68e] transition-colors">{project.title}</h3>
                    <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.desc}</p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs text-gray-500 bg-[#1a1a1a] px-2 py-1 rounded">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 border-t border-[#2a2a2a] pt-4">
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={`text-sm font-bold ${THEME_COLOR} flex items-center hover:text-white transition-colors`}
                      >
                        View Project <ExternalLink className="ml-1 w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const ContactSection = () => (
    <section id="contact" className="py-24 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <span className={`text-sm font-bold uppercase tracking-[0.2em] ${THEME_COLOR} mb-3 block`}>Let's Work Together</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Have a project in mind?</h2>
            <p className="text-gray-400 mb-10 text-lg">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. Let's create something amazing together!
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4 group">
                <div className={`w-12 h-12 rounded-full bg-[#141414] border border-[#2a2a2a] flex items-center justify-center ${THEME_COLOR} group-hover:bg-[#c6a68e] group-hover:text-black transition-all`}><Mail className="w-5 h-5" /></div>
                <a href={`mailto:${USER_DATA.email}`} className="text-gray-300 hover:text-white transition-colors font-medium">{USER_DATA.email}</a>
              </div>
              <div className="flex items-center gap-4 group">
                <div className={`w-12 h-12 rounded-full bg-[#141414] border border-[#2a2a2a] flex items-center justify-center ${THEME_COLOR} group-hover:bg-[#c6a68e] group-hover:text-black transition-all`}><MapPin className="w-5 h-5" /></div>
                <span className="text-gray-300 font-medium">{USER_DATA.location}</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 uppercase tracking-widest mb-4 font-bold">Follow Me</p>
              <div className="flex gap-4">
                {[
                  {icon: <Github size={18}/>, link: USER_DATA.socials.github},
                  {icon: <Linkedin size={18}/>, link: USER_DATA.socials.linkedin},
                  {icon: <Send size={18}/>, link: USER_DATA.socials.telegram}
                ].map((social, i) => (
                  <a key={i} href={social.link} className="w-10 h-10 rounded-full bg-[#141414] border border-[#2a2a2a] flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#c6a68e] hover:border-[#c6a68e] transition-all transform hover:-translate-y-1">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <Card className="bg-[#141414]">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <input type="text" className="w-full px-5 py-4 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] text-white focus:ring-1 focus:ring-[#c6a68e] focus:border-[#c6a68e] outline-none transition-all placeholder-gray-600" placeholder="Your Name" />
                </div>
                <div>
                  <input type="email" className="w-full px-5 py-4 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] text-white focus:ring-1 focus:ring-[#c6a68e] focus:border-[#c6a68e] outline-none transition-all placeholder-gray-600" placeholder="Your Email" />
                </div>
              </div>
              <div>
                <input type="text" className="w-full px-5 py-4 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] text-white focus:ring-1 focus:ring-[#c6a68e] focus:border-[#c6a68e] outline-none transition-all placeholder-gray-600" placeholder="Subject" />
              </div>
              <div>
                <textarea rows="4" className="w-full px-5 py-4 rounded-xl border border-[#2a2a2a] bg-[#0a0a0a] text-white focus:ring-1 focus:ring-[#c6a68e] focus:border-[#c6a68e] outline-none transition-all resize-none placeholder-gray-600" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className={`w-full py-4 rounded-xl ${THEME_BG} text-[#0a0a0a] font-bold text-lg ${THEME_HOVER} transition-colors flex justify-center items-center group`}>
                Send Message <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </Card>

        </div>
      </div>
    </section>
  );

  return (
    <div className="font-sans text-gray-300 bg-[#0a0a0a] min-h-screen selection:bg-[#c6a68e] selection:text-black">
      <style dangerouslySetInnerHTML={{__html: `
        html { scroll-behavior: smooth; background-color: #0a0a0a; }
        body { margin: 0; padding: 0; background-color: #0a0a0a; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #c6a68e; }
      `}} />

      {/* Top Loading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#c6a68e] z-50 transition-all duration-300 ease-out shadow-[0_0_10px_#c6a68e]"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-500 ${scrollProgress > 2 ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#1a1a1a] py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          <a href="#home" className="text-xl font-bold tracking-widest text-white flex items-center gap-2">
             <Code2 className={THEME_COLOR}/> TSEGAB<span className={THEME_COLOR}>.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8 font-medium text-sm text-gray-400">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className={`hover:text-white transition-colors relative ${activeSection === link.name.toLowerCase() ? 'text-white' : ''}`}
                  >
                    {link.name}
                    {activeSection === link.name.toLowerCase() && (
                      <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#c6a68e] rounded-full"></span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className={`px-6 py-2.5 rounded-lg ${THEME_BG} text-[#0a0a0a] font-bold text-sm ${THEME_HOVER} transition-colors flex items-center`}>
              Hire Me <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 focus:outline-none p-2 bg-[#141414] rounded-lg border border-[#2a2a2a]">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-[#1a1a1a] shadow-2xl py-4 flex flex-col px-6">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className={`py-4 border-b border-[#1a1a1a] text-sm tracking-wide ${activeSection === link.name.toLowerCase() ? `text-[#c6a68e] font-bold` : 'text-gray-400'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className={`mt-6 py-3 text-center rounded-lg ${THEME_BG} text-[#0a0a0a] font-bold`}>Hire Me</a>
          </div>
        )}
      </nav>

      <main>
        <HeroSection />
        <StatsAndAboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-[#1a1a1a] py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Tsegab Developer. All rights reserved.
          </p>
          <div className="flex items-center text-sm text-gray-500">
            Made with <span className="text-red-500 mx-1">❤</span> by Tsegab
          </div>
        </div>
      </footer>
    </div>
  );
}