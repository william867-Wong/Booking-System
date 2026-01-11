
import React from 'react';
import { Scissors, MessageCircle, Sparkles, ArrowRight, Star, ShieldCheck, Heart, Camera, Check } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-rose-100 selection:text-rose-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-50">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-200">
              <Scissors size={22} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 uppercase">GLAM<span className="text-rose-500">BOOK</span></span>
          </div>
          <button 
            onClick={onEnter}
            className="px-6 py-2 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            Booking
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none">
          <div className="absolute top-20 right-0 w-72 h-72 bg-rose-100/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-50/40 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-black mb-6 tracking-[0.2em] uppercase">
              <Sparkles size={14} />
              <span>A New Era of Beauty Management</span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-8">
              True <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-rose-600 to-rose-400">Elegance.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-lg mb-10 leading-relaxed font-medium">
              Transform your salon with GlamBook. Effortless scheduling, professional WhatsApp confirmations, and a world-class customer experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onEnter}
                className="group flex items-center justify-center gap-3 px-10 py-5 bg-rose-500 text-white rounded-2xl font-black text-lg hover:bg-rose-600 transition-all shadow-2xl shadow-rose-200 active:scale-95"
              >
                Booking
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Main Hero Image Container - Using Pexels for reliability */}
            <div className="relative h-[450px] md:h-[550px] lg:h-[650px] w-full rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[10px] border-white bg-slate-200">
              <img 
                src="https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Modern Salon Interior" 
                className="w-full h-full object-cover block opacity-100"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/10 to-transparent"></div>
            </div>

            {/* Floating Card 1: Confirmation */}
            <div className="absolute -bottom-8 -left-12 bg-white p-6 rounded-[32px] shadow-2xl border border-rose-50 animate-bounce-slow hidden xl:block w-64">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100">
                  <Check size={24} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Booking Sent</p>
                  <p className="font-black text-slate-900">Confirmed!</p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full animate-pulse"></div>
              </div>
            </div>

            {/* Floating Card 2: User Stats */}
            <div className="absolute -top-6 -right-10 bg-white/95 backdrop-blur-md p-5 rounded-[32px] shadow-xl border border-white/50 hidden xl:block">
              <div className="flex -space-x-4 mb-3">
                {[12, 44, 67, 89].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-slate-200">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Happy Client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.1em]">Loved by 10k+ users</p>
              <div className="flex items-center gap-1 mt-1 text-amber-400">
                {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="currentColor" />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Visual Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto bg-slate-50/30 rounded-[60px] my-10 border border-slate-100">
        <div className="text-center mb-20">
          <span className="text-rose-500 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">Artisan Services</span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6">Designed for you.</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Experience the pinnacle of beauty with our curated treatment catalog.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <ServiceCard 
            img="https://images.pexels.com/photos/3356170/pexels-photo-3356170.jpeg?auto=compress&cs=tinysrgb&w=800" 
            title="Signature Hair"
            category="Precision Cuts"
            price="$85+"
          />
          <ServiceCard 
            img="https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800" 
            title="Dermal Care"
            category="Facial Therapy"
            price="$120+"
          />
          <ServiceCard 
            img="https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=800" 
            title="Luxury Nails"
            category="Artisan Polish"
            price="$60+"
          />
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[140px]"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="order-2 lg:order-1 relative">
             <div className="relative z-10 rounded-[40px] overflow-hidden shadow-3xl border border-white/10 group bg-slate-800 h-[400px] md:h-[500px]">
               <img 
                 src="https://images.pexels.com/photos/3993448/pexels-photo-3993448.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                 alt="Stylist at work" 
                 className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105 block"
                 loading="lazy"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-40"></div>
             </div>
             {/* Decorative element behind image */}
             <div className="absolute -top-10 -left-10 w-full h-full border-2 border-white/5 rounded-[40px] -z-10"></div>
           </div>
           
           <div className="order-1 lg:order-2 space-y-10">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-rose-300 text-[10px] font-black tracking-[0.2em] uppercase">
               <Heart size={14} className="fill-current" />
               <span>Professional Grade</span>
             </div>
             
             <h2 className="text-6xl font-black leading-[0.9] tracking-tighter">Your Salon,<br />Elevated.</h2>
             
             <p className="text-slate-400 text-xl leading-relaxed font-light">
               GlamBook provides the aesthetic and functional tools needed to run a world-class salon. Seamlessly integrated with WhatsApp for modern communication.
             </p>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FeatureItem icon={<ShieldCheck className="text-emerald-400" />} text="Client History" />
                <FeatureItem icon={<Camera className="text-rose-400" />} text="Visual Schedule" />
                <FeatureItem icon={<Star className="text-amber-400" />} text="Custom Branding" />
                <FeatureItem icon={<MessageCircle className="text-sky-400" />} text="Instant WhatsApp" />
             </div>
             
             <button 
                onClick={onEnter}
                className="group px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:bg-rose-50 transition-all active:scale-95 flex items-center gap-3"
             >
               Start Booking
               <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
             </button>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-24 bg-white border-t border-rose-50">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white">
              <Scissors size={20} />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">GLAMBOOK</span>
          </div>
          <p className="text-slate-400 text-sm max-w-sm font-medium leading-relaxed">
            Leading the revolution in beauty salon management with design-first technology and seamless communication.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-10 text-slate-400 uppercase text-[10px] font-black tracking-[0.3em]">
            <a href="#" className="hover:text-rose-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Support</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Instagram</a>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-100 w-full text-slate-300 text-[10px] uppercase tracking-widest font-bold">
            © 2026 GlamBook International. All Rights Reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

const ServiceCard: React.FC<{ img: string; title: string; category: string; price: string }> = ({ img, title, category, price }) => (
  <div className="group cursor-pointer">
    <div className="relative overflow-hidden rounded-[40px] mb-6 h-[400px] shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-rose-100/50 bg-slate-200">
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] block opacity-100" 
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
      
      <div className="absolute top-6 right-6">
        <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-2xl font-black text-sm border border-white/20">
          {price}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 text-white">
        <p className="text-[10px] font-black tracking-[0.3em] uppercase mb-2 text-rose-300">{category}</p>
        <h4 className="text-3xl font-black tracking-tight leading-tight">{title}</h4>
      </div>
    </div>
  </div>
);

const FeatureItem: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
    <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-xl">
      {icon}
    </div>
    <span className="text-slate-100 font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default LandingPage;
