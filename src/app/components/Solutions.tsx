import { motion } from "motion/react";
import { Search, PenTool, Layout, Code2, Rocket, HeartHandshake } from "lucide-react";

export function Solutions() {
  const steps = [
    { title: "Discover", desc: "Understanding your business needs and goals.", icon: Search },
    { title: "Plan", desc: "Creating a comprehensive technical roadmap.", icon: PenTool },
    { title: "Design", desc: "Crafting beautiful, intuitive user experiences.", icon: Layout },
    { title: "Develop", desc: "Building robust solutions using modern tech.", icon: Code2 },
    { title: "Deploy", desc: "Seamlessly launching your product to market.", icon: Rocket },
    { title: "Support", desc: "Ongoing maintenance and continuous improvement.", icon: HeartHandshake },
  ];

  return (
    <section id="solutions" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cyan-400 font-semibold tracking-wide uppercase text-sm mb-3 block"
          >
            How We Work
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Proven Delivery Process
          </motion.h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               whileInView={{ width: "100%" }}
               viewport={{ once: true }}
               transition={{ duration: 1.5, ease: "easeInOut" }}
               className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-pink-500"
             />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center mb-6 relative z-10 group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-300 shadow-xl">
                  <step.icon className="w-6 h-6 text-slate-300 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-lg font-bold mb-2 text-slate-100">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed px-2">{step.desc}</p>
                
                {/* Mobile connecting line */}
                {index < steps.length - 1 && (
                  <div className="md:hidden absolute top-8 left-[calc(50%+2rem)] right-[calc(-50%+2rem)] h-0.5 bg-slate-800"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
