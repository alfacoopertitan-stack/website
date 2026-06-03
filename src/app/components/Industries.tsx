import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Industries() {
  const industries = [
    { 
      name: "Healthcare", 
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3ODA0Nzc0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-blue-600/80" 
    },
    { 
      name: "Education", 
      image: "https://images.unsplash.com/photo-1771765780945-c788a6ce4b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc4MDM0MDI5OHww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-amber-500/80" 
    },
    { 
      name: "Retail", 
      image: "https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBlY29tbWVyY2UlMjBidXNpbmVzc3xlbnwxfHx8fDE3ODA0NzkyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-pink-600/80" 
    },
    { 
      name: "Manufacturing", 
      image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW51ZmFjdHVyaW5nJTIwcm9ib3RpYyUyMGFybXxlbnwxfHx8fDE3ODA0NzkyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-slate-800/80" 
    },
    { 
      name: "Hotels & Leisure", 
      image: "https://images.unsplash.com/photo-1549294413-26f195200c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydHxlbnwxfHx8fDE3ODA0NzkyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-teal-600/80" 
    },
    { 
      name: "Logistics", 
      image: "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjBzaGlwcGluZyUyMGNhcmdvfGVufDF8fHx8MTc4MDQ3OTI2NXww&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-indigo-600/80" 
    },
    { 
      name: "Finance", 
      image: "https://images.unsplash.com/photo-1652151368404-d9b0e7713bdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwYmFua2luZyUyMGFwcHxlbnwxfHx8fDE3ODA0NzkyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-emerald-600/80" 
    },
    { 
      name: "Construction", 
      image: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBidWlsZGluZ3xlbnwxfHx8fDE3ODA0NzkyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      color: "from-orange-600/80" 
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3 block"
            >
              Industries We Serve
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-slate-900"
            >
              Customized Solutions For Every Sector
            </motion.h2>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-6 py-3 border-2 border-slate-200 rounded-full font-medium text-slate-900 hover:border-indigo-600 hover:text-indigo-600 transition-colors"
          >
            Discuss Your Industry
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative h-48 md:h-64 rounded-2xl overflow-hidden cursor-pointer"
            >
              <ImageWithFallback 
                src={ind.image} 
                alt={ind.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${ind.color} to-transparent opacity-80 group-hover:opacity-90 transition-opacity`}></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-white font-bold text-xl md:text-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform">{ind.name}</h3>
                <div className="w-8 h-1 bg-white mt-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-4 group-hover:translate-x-0"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
