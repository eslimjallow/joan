import { motion } from "motion/react";
import { Mail, Github, Linkedin, Twitter, ExternalLink, Download, Code, Users, Award, Star, CheckCircle2, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-[#EAB308]"
        >
          Joan Aghedo
        </motion.div>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-gray-300 hover:text-[#EAB308] transition-colors text-sm font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-transparent border border-[#EAB308] text-[#EAB308] hover:bg-[#EAB308] hover:text-black px-6 py-2 rounded-lg transition-all text-sm font-semibold flex items-center gap-2"
          >
            Let's Talk <span className="w-2 h-2 rounded-full bg-[#EAB308]"></span>
          </motion.a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-[#EAB308] mb-6">
            &lt;/&gt; Full Stack Website Developer
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <span className="text-[#EAB308]">Joan Aghedo</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-lg">
            I build high-converting websites that grow your business.
          </p>
          <p className="text-zinc-500 mb-10 max-w-md leading-relaxed">
            Full Stack Website Developer specialized in creating fast, secure, and SEO-optimized web solutions using cutting-edge AI tools like Cursor and Google AI Studio to deliver results 2x faster.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <button className="bg-[#EAB308] text-black px-8 py-3 rounded-lg font-bold hover:bg-[#CA8A04] transition-all flex items-center gap-2">
              View My Work <ExternalLink size={18} />
            </button>
            <button className="bg-transparent border border-zinc-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-zinc-900 transition-all flex items-center gap-2">
              Download CV <Download size={18} />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#EAB308] hover:border-[#EAB308] transition-all">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#EAB308] hover:border-[#EAB308] transition-all">
              <Linkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#EAB308] hover:border-[#EAB308] transition-all">
              <Twitter size={20} />
            </a>
            <a href="mailto:joanfelixag6@gmail.com" className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#EAB308] hover:border-[#EAB308] transition-all">
              <Mail size={20} />
            </a>
            <a href="https://wa.me/34603302378" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-green-500 hover:border-green-500 transition-all">
              <MessageCircle size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#EAB308]/20 to-transparent p-1">
             {/* Note: In a real app we'd use the person's image here. Using a placeholder for now */}
            <div className="w-full h-full bg-zinc-900 rounded-[22px] flex items-center justify-center overflow-hidden">
                <img 
                    src="/src/assets/images/regenerated_image_1779304918775.jpg" 
                    alt="Joan Aghedo" 
                    className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
                    referrerPolicy="no-referrer"
                />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-1/2 -right-8 w-24 h-24 grid grid-cols-4 gap-2 opacity-20">
            {[...Array(16)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-[#EAB308] rounded-full"></div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "Projects Completed", value: "20+", icon: Code },
    { label: "Happy Clients", value: "15+", icon: Users },
    { label: "Years Experience", value: "2+", icon: Award },
    { label: "Client Satisfaction", value: "100%", icon: Star },
  ];

  return (
    <section className="py-12 bg-zinc-950">
      <div className="container mx-auto px-6 border border-zinc-800 rounded-3xl p-8 bg-zinc-900/10 backdrop-blur-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center md:border-r last:border-r-0 border-zinc-800"
            >
              <stat.icon className="mx-auto text-[#EAB308] mb-4" size={24} />
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutAndSkills = () => {
  const skills = [
    { name: "HTML", level: 95, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "JavaScript", level: 90, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "Cursor (AI IDE)", level: 95, icon: "https://cursor.com/favicon.ico" },
    { name: "Google AI Studio", level: 85, icon: "https://www.gstatic.com/lamda/images/favicon_v2_f86ef5678453ae52a7c4.png" },
    { name: "Node.js", level: 80, icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20">
        <div>
          <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Building digital experiences that make an impact.
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-8">
            I'm a Full Stack Website Developer passionate about creating beautiful, functional, and user-centered websites. I build modern front-ends using HTML, CSS, and JavaScript, and develop intelligent, scalable back-ends with tools like Cursor and Google AI Studio.
          </p>
          <button className="border border-zinc-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-zinc-900 transition-all flex items-center gap-2">
            <Users size={18} /> More About Me
          </button>
        </div>

        <div id="skills">
          <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">My Skills</span>
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <div key={skill.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <img src={skill.icon} alt={skill.name} className="w-6 h-6 rounded grayscale" onError={(e) => e.currentTarget.style.display = 'none'} />
                    <span className="text-white text-sm font-medium">{skill.name}</span>
                  </div>
                  <span className="text-zinc-500 text-xs">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-[#EAB308]"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-10 text-zinc-400 hover:text-[#EAB308] flex items-center gap-2 text-sm font-medium transition-colors">
            View All Skills <div className="grid grid-cols-2 gap-0.5">
              {[...Array(4)].map((_, i) => <div key={i} className="w-1 h-1 bg-current rounded-sm"></div>)}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
    const projects = [
      {
        title: "Modern E-commerce Suite",
        category: "Conversion Optimization",
        description: "Built a lightning-fast shopping experience that increased mobile checkout conversion by 35%.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
        link: "#"
      },
      {
        title: "SaaS Business Dashboard",
        category: "Data Visualization",
        description: "Real-time analytics platform for startups to track growth metrics and user retention.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
        link: "#"
      },
      {
        title: "AI-Powered Customer Support",
        category: "AI Integration",
        description: "Custom LLM integration that reduced support ticket volume by 40% using automated triaging.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
        link: "#"
      }
    ];
  
    return (
      <section id="projects" className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">Results-Driven Work</span>
              <h2 className="text-4xl font-bold text-white">Project Case Studies.</h2>
            </div>
            <button className="hidden md:flex text-zinc-400 hover:text-white items-center gap-2 px-6 py-2 border border-zinc-800 rounded-lg text-sm transition-all">
              View All Projects <ExternalLink size={14} />
            </button>
          </div>
  
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[#EAB308] text-[10px] uppercase font-bold tracking-tighter mb-2 block">{project.category}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <a href={project.link} className="inline-flex items-center gap-2 text-[#EAB308] hover:underline transition-colors text-sm font-medium">
                    View Case Study <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

const Services = () => {
  const services = [
    { 
        title: "Custom Web Solutions", 
        desc: "Tailored websites built for performance, security, and scalability. Perfect for established businesses looking to level up.", 
        icon: Code,
        features: ["Mobile-Responsive", "SEO-Ready", "Fast Load Times"]
    },
    { 
        title: "Growth-Focused UI/UX", 
        desc: "Design that doesn't just look good, but works hard to convert your website visitors into paying customers.", 
        icon: Users,
        features: ["User Research", "Wireframing", "Conversion Optimization"]
    },
    { 
        title: "AI & Automation", 
        desc: "Integrating powerful AI into your workflow to automate repetitive tasks and provide smart insights to your users.", 
        icon: Star,
        features: ["Gemini Integration", "Custom Chatbots", "Workflow Automation"]
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">Scalable Services</span>
          <h2 className="text-4xl font-bold text-white mb-6">How I help your business win.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-[#EAB308]/50 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-[#EAB308] mb-6 group-hover:bg-[#EAB308] group-hover:text-black transition-all">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                        <CheckCircle2 size={14} className="text-[#EAB308]" /> {feature}
                    </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Discovery", desc: "We discuss your goals, target audience, and business requirements.", icon: "01" },
    { title: "Strategy", desc: "Creating a roadmap and wireframes focused on conversion and UX.", icon: "02" },
    { title: "Development", desc: "Building the solution with modern tech and AI for rapid delivery.", icon: "03" },
    { title: "Launch", desc: "Rigorous testing followed by seamless deployment and hand-off.", icon: "04" },
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
                <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">The Workflow</span>
                <h2 className="text-4xl font-bold text-white mb-6">A clear path to launch.</h2>
                <p className="text-zinc-500 text-sm leading-relaxed">
                    Transparent communication and efficient milestones ensure your project stays on track and exceeds expectations.
                </p>
            </div>
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group pt-4"
            >
              <div className="text-6xl font-black text-white/5 absolute -top-4 -left-2 group-hover:text-[#EAB308]/10 transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 mt-8 relative z-10">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
    const faqs = [
        { q: "How long does a project take?", a: "Most website projects are completed within 2–4 weeks, depending on complexity and provided feedback." },
        { q: "Will the website be mobile-friendly?", a: "Absolutely. 100% responsive design is non-negotiable for any modern business website." },
        { q: "Do you offer post-launch support?", a: "Yes, I provide 30 days of free support after launch to ensure everything runs smoothly." },
        { q: "What tech stack do you use?", a: "I specialize in React, Node.js, and Tailwind CSS, leveraging AI tools like Cursor for hyper-efficient development." }
    ];

    return (
        <section id="faq" className="py-24">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">Questions</span>
                        <h2 className="text-4xl font-bold text-white mb-6">Frequently Asked Questions.</h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
                                <h3 className="text-lg font-bold text-white mb-4">{faq.q}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
      <section id="contact" className="py-24 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#EAB308]/10 to-transparent border border-[#EAB308]/20 rounded-[40px] p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <Mail size={120} className="text-[#EAB308] -rotate-12" />
            </div>
            
            <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-6 block">Ready to start?</span>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">Let's build something amazing together.</h2>
            <p className="text-zinc-400 mb-12 max-w-xl mx-auto">
              I am currently available for new projects. If you have an idea that you want to bring to life, feel free to reach out.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="mailto:joanfelixag6@gmail.com" className="bg-[#EAB308] text-black px-10 py-4 rounded-xl font-bold hover:scale-105 transition-all text-lg shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                Email Me Now
              </a>
              <a href="tel:+34603302378" className="bg-transparent border border-zinc-700 text-white px-10 py-4 rounded-xl font-bold hover:bg-zinc-900 transition-all text-lg flex items-center gap-3">
                Call: +34 603 302 378
              </a>
            </div>
          </div>
          
          <div className="mt-24 pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-sm gap-8">
            <div>© 2024 Joan Aghedo. All rights reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
            </div>
            <div className="flex items-center gap-2">
              Built with <span className="text-[#EAB308]">❤</span> using <span className="text-white font-mono">Cursor + AI Studio</span>
            </div>
          </div>
        </div>
      </section>
    );
  };

const Testimonials = () => {
    const reviews = [
      {
        name: "Sarah Johnson",
        role: "CEO at TechFlow",
        content: "Joan delivered our website ahead of schedule and the quality was beyond our expectations. Her attention to detail and ability to solve complex problems is remarkable.",
        image: "https://i.pravatar.cc/150?u=sarah"
      },
      {
        name: "David Chen",
        role: "Founder of GreenGrid",
        content: "Working with Joan was a breeze. She took our vision and turned it into a high-performance web application. Highly recommended for any serious business owner.",
        image: "https://i.pravatar.cc/150?u=david"
      }
    ];
  
    return (
      <section id="testimonials" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#EAB308] text-xs font-bold uppercase tracking-widest mb-4 block">Testimonials</span>
            <h2 className="text-4xl font-bold text-white mb-6">What my clients say.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 relative"
              >
                <Star className="text-[#EAB308] absolute top-8 right-8 opacity-20" size={40} />
                <p className="text-zinc-400 italic mb-8 relative z-10 leading-relaxed">
                  "{review.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full ring-2 ring-zinc-800" />
                  <div>
                    <div className="text-white font-bold">{review.name}</div>
                    <div className="text-zinc-500 text-sm tracking-tight">{review.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

const FloatingContact = () => {
    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
            <motion.a
                href="mailto:joanfelixag6@gmail.com"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                className="w-14 h-14 bg-zinc-900 border border-zinc-800 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-zinc-800 transition-colors"
                title="Email Me"
            >
                <Mail size={24} />
            </motion.a>
            <motion.a
                href="https://wa.me/34603302378"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-green-500 transition-colors"
                title="WhatsApp Me"
            >
                <MessageCircle size={28} fill="currentColor" fillOpacity={0.2} />
            </motion.a>
        </div>
    );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-[#EAB308]/30 selection:text-[#EAB308] relative overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed top-0 -left-1/4 w-1/2 h-1/2 bg-[#EAB308]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-0 -right-1/4 w-1/2 h-1/2 bg-[#EAB308]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      
      <div className="relative z-10">
        <Navbar />
        <FloatingContact />
        <Hero />
        <Stats />
        <AboutAndSkills />
        <Process />
        <Projects />
        <Services />
        <Testimonials />
        <FAQ />
        <Contact />
      </div>
    </div>
  );
}
