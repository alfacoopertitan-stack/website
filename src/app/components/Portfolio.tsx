import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: "FinTech Mobile App",
      category: "App Development",
      image: "https://images.unsplash.com/photo-1652151368404-d9b0e7713bdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwYmFua2luZyUyMGFwcHxlbnwxfHx8fDE3ODA0NzkyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Global Logistics ERP",
      category: "Enterprise System",
      image: "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBzaGlwcGluZyUyMGNhcmdvfGVufDF8fHx8MTc4MDQ3OTI2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "E-Commerce Platform",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBlY29tbWVyY2UlMjBidXNpbmVzc3xlbnwxfHx8fDE3ODA0NzkyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Healthcare Portal",
      category: "UI/UX & Frontend",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3ODA0Nzc0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-12">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3 block"
        >
          Selected Works
        </motion.span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 max-w-2xl"
          >
            Digital Experiences That Drive Results
          </motion.h2>
          
          <div className="flex gap-4">
             <button 
               onClick={() => scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
               className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center hover:bg-white hover:shadow-md transition-all"
             >
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
             </button>
             <button 
               onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
               className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-900/20"
             >
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
             </button>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 md:gap-8 px-6 md:px-12 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="min-w-[85vw] md:min-w-[600px] snap-center group cursor-pointer"
          >
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 shadow-xl shadow-slate-200/50">
              <ImageWithFallback 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
              
              <div className="absolute top-6 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                <ArrowUpRight className="w-6 h-6 text-slate-900" />
              </div>
            </div>
            <div className="px-2">
              <span className="text-indigo-600 font-medium text-sm block mb-2">{project.category}</span>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
