import { motion } from "motion/react";
import { 
  Globe, 
  AppWindow, 
  Smartphone, 
  Database, 
  Users, 
  LineChart, 
  Megaphone, 
  Share2, 
  PenTool 
} from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Website Development",
      description: "Custom, responsive websites built for speed and conversion.",
      icon: Globe,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Web App Development",
      description: "Complex, scalable web applications to power your business logic.",
      icon: AppWindow,
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      icon: Smartphone,
      color: "from-violet-500 to-indigo-500"
    },
    {
      title: "ERP Systems",
      description: "Comprehensive enterprise resource planning to unify your operations.",
      icon: Database,
      color: "from-fuchsia-500 to-pink-500"
    },
    {
      title: "HR Systems",
      description: "Modern human resource management tools for growing teams.",
      icon: Users,
      color: "from-rose-500 to-orange-500"
    },
    {
      title: "CRM Solutions",
      description: "Customer relationship management customized to your sales pipeline.",
      icon: LineChart,
      color: "from-orange-500 to-amber-500"
    },
    {
      title: "Digital Marketing",
      description: "Data-driven campaigns to grow your online presence and ROI.",
      icon: Megaphone,
      color: "from-emerald-500 to-teal-500"
    },
    {
      title: "Social Media",
      description: "Strategic social media management and viral marketing campaigns.",
      icon: Share2,
      color: "from-cyan-500 to-blue-500"
    },
    {
      title: "Branding Solutions",
      description: "Logo design, corporate identity, and complete branding packages.",
      icon: PenTool,
      color: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-50/50 rounded-bl-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Comprehensive Digital Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            From stunning websites to complex ERP systems, we provide end-to-end technological solutions to elevate your business.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl p-8 border border-slate-100 hover:border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-600/10 cursor-pointer overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none ${service.color}`}></div>
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center group-hover:bg-opacity-0 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-slate-800 group-hover:text-white transition-colors duration-300" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
