import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO, RetailFlow",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIvd29tYW58ZW58MXx8fHwxNzgwNDc5MjY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      content: "TechNova completely transformed our e-commerce platform. Their team is incredibly skilled and delivered a solution that doubled our conversion rate in just two months."
    },
    {
      name: "David Silva",
      role: "Operations Manager, Global Logistics",
      image: "https://images.unsplash.com/photo-1718209881007-c0ecdfc00f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwbWFufGVufDF8fHx8MTc4MDQ3OTI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      content: "The custom ERP system they built for us streamlined operations across 5 countries. The level of professionalism and technical expertise is unmatched in Sri Lanka."
    },
    {
      name: "Emily Chen",
      role: "Founder, HealthTech Startup",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIvd29tYW58ZW58MXx8fHwxNzgwNDc5MjY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      content: "From design to deployment, they were exceptional. The mobile app they created for our healthcare service is beautiful, fast, and exactly what our users needed."
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/30 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/30 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Client Success Stories</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Don't just take our word for it. Here's what our partners have to say about working with us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-white/10" />
              <div className="flex items-center gap-4 mb-6">
                <ImageWithFallback src={test.image} alt={test.name} className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500" />
                <div>
                  <h4 className="font-bold text-lg">{test.name}</h4>
                  <p className="text-sm text-cyan-400">{test.role}</p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed italic">"{test.content}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
