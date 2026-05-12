import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Linkedin, 
  ChevronRight, 
  Users, 
  Star, 
  Briefcase, 
  Stethoscope, 
  HeartPulse, 
  Ambulance, 
  Wallet, 
  PiggyBank,
  Infinity,
  CheckCircle2,
  Menu,
  X,
  Phone,
  Mail,
  Calendar,
  Clock,
  DollarSign
} from 'lucide-react';

// --- Components ---

const Logo = ({ size = "h-8 w-8" }: { size?: string }) => (
  <div className={`relative flex items-center justify-center ${size}`}>
    <Shield className={`${size} text-brand-orange`} />
    <Infinity className="absolute w-[60%] h-[60%] text-brand-orange top-[55%] translate-y-[-50%]" strokeWidth={3} />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-brand-blue/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-bold tracking-tight text-white">Nicolas <span className="text-brand-orange">Kerbaj</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium hover:text-brand-orange transition-colors">Home</a>
            <a href="#about" className="text-sm font-medium hover:text-brand-orange transition-colors">About</a>
            <a href="#services" className="text-sm font-medium hover:text-brand-orange transition-colors">Services</a>
            <a href="https://www.linkedin.com/in/nicolas-kerbaj" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-brand-orange transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#contact" className="px-6 py-2 bg-brand-orange text-white rounded-full text-sm font-semibold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
              Free Consultation
            </a>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <a href="https://www.linkedin.com/in/nicolas-kerbaj" target="_blank" rel="noopener noreferrer" className="text-slate-400">
              <Linkedin className="w-5 h-5" />
            </a>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-300">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-blue border-b border-white/10 px-4 pt-2 pb-6 space-y-1"
        >
          <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-white/5">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-white/5">About</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium border-b border-white/5">Services</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-brand-orange font-bold">Free Consultation</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-brand-blue">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-grey/50 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
             <div className="h-[1px] w-12 bg-brand-orange" />
             <span className="text-brand-orange text-lg font-bold tracking-widest uppercase">Nicolas Kerbaj</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-white mb-6 leading-tight">
            Smart <span className="text-brand-orange">Protection</span> for<br /> 
            Secure and Better Tomorrow.
          </h1>
          <blockquote className="text-2xl font-display italic text-brand-light-grey mb-10 border-l-4 border-brand-orange pl-6 py-2">
            "I am not here to impress you. I am here to create the proper protection for you and your family."
          </blockquote>
          
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="w-48 h-48 bg-brand-orange text-white rounded-full font-bold hover:bg-orange-600 transition-all flex items-center justify-center text-center shadow-2xl shadow-orange-500/30 text-lg leading-tight p-6 hover:scale-105 transform active:scale-95">
              Free Consultation
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl grayscale hover:grayscale-0 transition-all duration-1000 border border-white/5">
             <img 
               src="https://picsum.photos/seed/nicolas/800/1000" 
               alt="Nicolas Kerbaj" 
               className="object-cover w-full h-full"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-blue to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card p-8 shadow-2xl bg-brand-grey/80 space-y-2">
             <div className="flex items-center gap-2 text-brand-orange mb-1">
                <Star className="fill-brand-orange w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-tighter">Accreditation</span>
             </div>
             <div className="text-xl font-bold text-white uppercase tracking-wider">EB <span className="text-brand-orange">Platinum</span> Member</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const stats = [
    { label: "Years Experience", value: "25+" },
    { label: "Families Protected", value: "700+" }
  ];

  const backgrounds = [
    "Investment and Asset Advisor",
    "Insurance Consultant",
    "NLP Professional",
    "Interior Architect",
    "Real Estate Specialist",
    "Customer Service Manager"
  ];

  return (
    <section id="about" className="py-24 bg-brand-blue relative">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20">
             <div className="space-y-12">
                <div>
                   <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">The Consultant</h2>
                   <h3 className="text-4xl md:text-5xl font-display text-white mb-8">A multi-disciplinary approach to security.</h3>
                   <p className="text-brand-light-grey text-lg leading-relaxed">
                     Protecting your future requires more than just a policy. It requires a deep understanding of architecture, management, and human psychology. My background allows me to analyze risks from angles others miss.
                   </p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                   {stats.map((s, i) => (
                      <div key={i} className="border-l border-brand-orange pl-6 py-2">
                         <div className="text-5xl font-display font-bold text-white mb-2">{s.value}</div>
                         <div className="text-sm text-brand-light-grey uppercase tracking-widest font-medium">{s.label}</div>
                      </div>
                   ))}
                </div>

                <div className="glass-card p-10 border border-brand-orange/20 bg-brand-orange/5">
                   <p className="text-white font-medium italic mb-0">
                     Nicolas is recognized as a premier <span className="text-brand-orange font-bold">EB Platinum Member</span>, setting the standard forexcellence in elite employee benefits and wealth protection.
                   </p>
                </div>
             </div>

             <div className="space-y-8">
                <h4 className="text-brand-orange font-bold uppercase tracking-widest text-sm">Professional</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {backgrounds.map((bg, i) => (
                      <motion.div 
                       key={i}
                       whileHover={{ scale: 1.02 }}
                       className="glass-card p-6 flex items-center justify-between border-white/5 hover:border-brand-orange/30 transition-all cursor-default"
                      >
                         <span className="text-slate-200 font-medium">{bg}</span>
                         <CheckCircle2 className="text-brand-orange w-5 h-5 opacity-50" />
                      </motion.div>
                   ))}
                   <div className="md:col-span-2 relative h-[300px] mt-4 rounded-xl overflow-hidden grayscale brightness-50">
                       <img src="https://picsum.photos/seed/expertise/1000/600" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                       <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-brand-blue/40">
                          <p className="text-white text-xl font-display italic">"Comprehensive protection built on a foundation of diverse global expertise."</p>
                       </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Corporate Employee Benefits",
      desc: "Comprehensive corporate medical insurance models. Protect and safeguard your employees' well-being while optimizing your business operations.",
      icon: <Briefcase className="w-7 h-7" />,
      image: "https://picsum.photos/seed/corporate/600/400"
    },
    {
      title: "Life Insurance",
      desc: "Customized death benefits and financial security plans tailored to ensure your family's lifestyle remains uninterrupted in any circumstance.",
      icon: <HeartPulse className="w-7 h-7" />,
      image: "https://picsum.photos/seed/life/600/400"
    },
    {
      title: "Disability Coverage",
      desc: "Income protection for times when you cannot work. Ensuring your financial obligations are met even if your health takes a detour.",
      icon: <Ambulance className="w-7 h-7" />,
      image: "https://picsum.photos/seed/disability/600/400"
    },
    {
      title: "Critical Illness Plans",
      desc: "Direct financial support upon diagnosis of severe conditions, allowing you to focus strictly on recovery without the burden of hospital bills.",
      icon: <Stethoscope className="w-7 h-7" />,
      image: "https://picsum.photos/seed/illness/600/400"
    },
    {
      title: "Backup Plans for Kids",
      desc: "Tailored protection models ensuring your children's future and educational needs are secured against any unforeseen life events.",
      icon: <Users className="w-7 h-7" />,
      image: "https://picsum.photos/seed/kids/600/400"
    },
    {
      title: "Future Savings",
      desc: "Critical saving structures designed for your future self and the ones you love. Long-term wealth creation with built-in security.",
      icon: <PiggyBank className="w-7 h-7" />,
      image: "https://picsum.photos/seed/savings/600/400"
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-grey/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-display text-white mb-6">Tailored solutions for complex lives.</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {services.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group glass-card overflow-hidden hover:bg-brand-grey transition-all border-white/5"
              >
                 <div className="h-56 relative overflow-hidden">
                    <img 
                      src={s.image} 
                      alt={s.title} 
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-blue/20 transition-opacity" />
                 </div>
                 <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                       <div className="text-brand-orange">{s.icon}</div>
                       <h4 className="text-xl font-bold text-white group-hover:text-brand-orange transition-colors">{s.title}</h4>
                    </div>
                    <p className="text-brand-light-grey leading-relaxed">{s.desc}</p>
                 </div>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
    const list = [
        { name: "John D.", text: "Nicolas transformed how our company looks at employee benefits. The medical plans he found were 30% more effective than our previous provider." },
        { name: "Maria S.", text: "Finally someone who explains life insurance without the jargon. I feel secure knowing my kids are truly protected." },
        { name: "David K.", text: "His background in engineering shows. He analyzed my portfolio with a level of precision I've never seen in insurance." }
    ];

    return (
        <section className="py-24 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-2">Testimonials</h2>
                    <h3 className="text-3xl font-display text-white italic">"A legacy of trust, one family at a time."</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {list.map((t, i) => (
                        <div key={i} className="glass-card p-10 bg-white/5 flex flex-col justify-between">
                            <p className="text-slate-300 italic mb-8 leading-relaxed">"{t.text}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center font-bold text-white">{t.name[0]}</div>
                                <span className="text-white font-bold">{t.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ComparisonSection = () => {
  return (
    <section className="py-24 bg-brand-blue relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[100px] -z-10" />
       
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-12 lg:p-20 bg-brand-grey/40 relative">
             <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                   <h3 className="text-4xl md:text-5xl font-display text-white leading-tight">
                     Did you know you can insure <span className="text-brand-orange">yourself</span> for just $20 a month?
                   </h3>
                   <div className="pt-8 flex flex-col gap-6">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                            <PiggyBank className="w-6 h-6" />
                         </div>
                         <span className="text-white text-3xl font-bold">$20/mo Protection</span>
                      </div>
                   </div>
                </div>

                <div className="relative">
                   <div className="aspect-square relative flex items-center justify-center">
                      <div className="absolute inset-0 border-[20px] border-brand-orange/10 rounded-full animate-pulse" />
                      <div className="relative z-10 text-center space-y-4">
                         <h4 className="text-white text-3xl font-bold uppercase tracking-widest">Free Consultation</h4>
                         <p className="text-brand-light-grey max-w-xs mx-auto">Take the first step towards a secured future today. It's affordable, smart, and necessary.</p>
                         <a href="#contact" className="inline-block mt-4 px-10 py-4 bg-brand-orange text-white rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-orange-500/30">
                            Claim Free Quote
                         </a>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};

const InquiryForm = () => {
  const [step, setStep] = useState(1);
  const incomes = [
    "$15,000 - $25,000",
    "$25,000 - $35,000",
    "$35,000 - $45,000",
    "$50,000 and above"
  ];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle final submission
    alert("Inquiry and Schedule submitted successfully!");
  };

  return (
    <section id="contact" className="py-24 bg-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h2>
           <h3 className="text-4xl md:text-5xl font-display text-white mb-6">Let’s build your <span className="italic">safety net</span>.</h3>
        </div>

        <div className="max-w-4xl mx-auto">
          <form className="glass-card p-8 md:p-12 space-y-8 border-white/5" onSubmit={step === 1 ? handleNext : handleSubmit}>
            {step === 1 ? (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Users className="w-3 h-3" /> Full Name
                      </label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" placeholder="Enter your name" required />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Mail className="w-3 h-3" /> Email Address
                      </label>
                      <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" placeholder="name@email.com" required />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Phone className="w-3 h-3" /> Phone Number
                      </label>
                      <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" placeholder="000 000 0000" />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Calendar className="w-3 h-3" /> Date of Birth
                      </label>
                      <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all text-slate-400" />
                   </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Wallet className="w-3 h-3" /> Estimated Annual Income (Optional)
                      </label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all appearance-none">
                        <option className="bg-brand-blue">Select Income Range</option>
                        {incomes.map(inc => <option key={inc} className="bg-brand-blue">{inc}</option>)}
                      </select>
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <DollarSign className="w-3 h-3" /> What's your budget?
                      </label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" placeholder="Your estimated monthly budget" />
                   </div>
                </div>

                <div className="space-y-1">
                   <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                      <Briefcase className="w-3 h-3" /> Services interested in
                   </label>
                   <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["Corporate Group Medical", "Backup Plans for Kids", "Life", "Disability", "Illness", "Future Savings"].map(opt => (
                         <label key={opt} className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                            <input type="checkbox" className="accent-brand-orange" />
                            <span className="text-xs text-white uppercase">{opt}</span>
                         </label>
                      ))}
                   </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey block mb-2">Leave a Note</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all resize-none" placeholder="Is there anything specific you would like to discuss?"></textarea>
                </div>

                <div className="pt-4 flex justify-center">
                  <button type="submit" className="px-12 py-5 bg-brand-orange text-white rounded-full font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 text-lg flex items-center gap-2">
                    Schedule a Slot <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-12"
              >
                <div className="text-center space-y-4">
                  <h4 className="text-2xl font-display text-white">Select your preferred time</h4>
                  <p className="text-brand-light-grey max-w-md mx-auto">When would be the best time for Nicolas to call you for a detailed consultation?</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Calendar className="w-3 h-3" /> Preferred Date
                      </label>
                      <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" required />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-light-grey flex items-center gap-2 mb-2">
                        <Clock className="w-3 h-3" /> Preferred Time
                      </label>
                      <input type="time" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-brand-orange outline-none transition-all" required />
                   </div>
                </div>

                <div className="pt-8 flex flex-col md:flex-row items-center justify-center gap-6">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="text-slate-400 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
                  >
                    ← Back to personal details
                  </button>
                  <button type="submit" className="px-20 py-5 bg-brand-orange text-white rounded-full font-bold hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 text-lg">
                    Submit
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-brand-blue relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 items-start mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
               <Logo />
               <span className="text-2xl font-bold text-white uppercase tracking-tighter">Nicolas <span className="text-brand-orange">Kerbaj</span></span>
            </div>
            <p className="text-brand-light-grey leading-relaxed max-w-xs">
              25 years of multi-disciplinary expertise in building secure tomorrows for families and corporations globally.
            </p>
          </div>
          
          <div className="space-y-6 md:pl-12">
             <h4 className="text-white font-bold uppercase tracking-widest text-sm">Navigation</h4>
             <ul className="space-y-4 text-brand-light-grey">
                <li><a href="#home" className="hover:text-brand-orange transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-brand-orange transition-colors">The Consultant</a></li>
                <li><a href="#services" className="hover:text-brand-orange transition-colors">Protect Services</a></li>
                <li><a href="#contact" className="hover:text-brand-orange transition-colors">Consultation</a></li>
             </ul>
          </div>

          <div className="space-y-6">
             <h4 className="text-white font-bold uppercase tracking-widest text-sm">Follow Nicolas</h4>
             <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/nicolas-kerbaj" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-brand-orange hover:border-brand-orange transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://wa.me/your_number_here" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-green-600 hover:border-green-600 transition-all font-bold text-xs">
                  WA
                </a>
             </div>
             <p className="text-xs text-brand-light-grey uppercase tracking-widest font-medium">Contact Nicolas directly via WhatsApp or LinkedIn.</p>
          </div>
        </div>

        <div className="mt-12 p-8 glass-card bg-white/5 text-sm text-brand-light-grey leading-relaxed">
          <p>
            <span className="text-white font-bold block mb-2 uppercase tracking-widest text-xs">Privacy & Client Privilege:</span>
            All information shared on this platform are protected by customer-client privilege. It will not be shared with anyone unless accepted by client.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <div className="text-xs text-slate-500 uppercase tracking-widest">
            © 2026 Nicolas Kerbaj. EB Platinum Member.
          </div>
          <div className="flex gap-8 text-[10px] text-slate-600 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function LandingPage() {
  return (
    <div className="selection:bg-brand-orange selection:text-white scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <ComparisonSection />
      <InquiryForm />
      <Footer />
    </div>
  );
}

