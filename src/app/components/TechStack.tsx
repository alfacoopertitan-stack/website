import { motion } from "motion/react";

export function TechStack() {
  const technologies = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "N" },
    { name: "Flutter", icon: "📱" },
    { name: "Node.js", icon: "🟩" },
    { name: "Laravel", icon: "🔺" },
    { name: "Python", icon: "🐍" },
    { name: "AWS", icon: "☁️" },
    { name: "Azure", icon: "⛅" },
    { name: "Docker", icon: "🐳" },
    { name: "MySQL", icon: "🐬" },
    { name: "PostgreSQL", icon: "🐘" },
  ];

  return (
    <section className="py-20 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h3 className="text-xl font-bold text-slate-900 mb-10">Powered by Modern Technologies</h3>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-full border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-default"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="font-semibold text-slate-700">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
