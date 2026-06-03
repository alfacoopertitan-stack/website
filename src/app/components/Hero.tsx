import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-slate-50"
    >
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full bg-cyan-500/10 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
              <span className="text-sm font-medium text-indigo-900">
                #1 Tech Agency in Sri Lanka
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight"
            >
              Transform Your Business Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Technology</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed"
            >
              Custom Software, ERP Systems, Mobile Apps, Websites & Digital
              Marketing Solutions tailored for local SMEs and global enterprises.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-medium rounded-full overflow-hidden transition-all hover:shadow-xl hover:shadow-slate-900/20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Start Your Project</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 font-medium rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                  <Play className="w-3 h-3 text-slate-900 ml-0.5" />
                </div>
                View Portfolio
              </a>
            </motion.div>
            
            {/* Trusted by section */}
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 0.8, delay: 0.6 }}
               className="mt-16 pt-8 border-t border-slate-200/60"
            >
              <p className="text-sm font-medium text-slate-500 mb-4">Trusted by innovative companies worldwide</p>
              <div className="flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Placeholder logos using text for simplicity */}
                <span className="text-xl font-bold font-serif">Acme Corp</span>
                <span className="text-xl font-bold tracking-tighter">GLOBAL</span>
                <span className="text-xl font-black italic">TechFlow</span>
                <span className="text-xl font-medium tracking-widest">NEXUS</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            {/* 3D Dashboard Mockup Container */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-cyan-500/20 rounded-[2.5rem] rotate-6 transform-gpu"></div>
              <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-[2.5rem] border border-white/60 shadow-2xl overflow-hidden transform-gpu -rotate-3 transition-transform hover:rotate-0 duration-500">
                <div className="absolute top-0 left-0 right-0 h-12 bg-white/60 border-b border-white/50 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="pt-12 w-full h-full relative">
                   <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBVSXxlbnwxfHx8fDE3ODA0NzkyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Modern Dashboard UI" 
                    className="w-full h-full object-cover opacity-90"
                  />
                  {/* Floating elements over the dashboard */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-6 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">+</div>
                      <div>
                        <div className="text-xs text-slate-500 font-medium">Revenue</div>
                        <div className="text-sm font-bold text-slate-900">$12,450</div>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -left-6 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100"
                  >
                    <div className="flex gap-2 items-end h-8">
                      <div className="w-2 bg-indigo-200 rounded-t-sm h-1/3"></div>
                      <div className="w-2 bg-indigo-300 rounded-t-sm h-1/2"></div>
                      <div className="w-2 bg-indigo-400 rounded-t-sm h-full"></div>
                      <div className="w-2 bg-indigo-600 rounded-t-sm h-4/5"></div>
                    </div>
                    <div className="text-xs text-slate-500 font-medium mt-2">Growth Traffic</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
