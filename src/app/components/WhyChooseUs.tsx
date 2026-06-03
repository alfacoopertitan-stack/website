import { motion } from "motion/react";
import { Lightbulb, ShieldCheck, HeadphonesIcon } from "lucide-react";

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
            Why Partner With Us?
          </h2>
          <p className="text-lg text-slate-600">
            We don't just build software; we build businesses. Our approach combines technical excellence with deep strategic thinking.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Innovation First",
              desc: "We stay ahead of the curve, leveraging AI and modern stacks to give you a competitive edge.",
              icon: Lightbulb,
              color: "text-amber-500",
              bg: "bg-amber-100"
            },
            {
              title: "Uncompromising Quality",
              desc: "Rigorous testing and code reviews ensure your product is secure, scalable, and flawless.",
              icon: ShieldCheck,
              color: "text-indigo-600",
              bg: "bg-indigo-100"
            },
            {
              title: "24/7 Dedicated Support",
              desc: "Our relationship doesn't end at launch. We provide ongoing maintenance and proactive support.",
              icon: HeadphonesIcon,
              color: "text-emerald-500",
              bg: "bg-emerald-100"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`w-20 h-20 mx-auto rounded-2xl ${item.bg} flex items-center justify-center mb-8 transform group-hover:rotate-6 transition-transform`}>
                <item.icon className={`w-10 h-10 ${item.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
