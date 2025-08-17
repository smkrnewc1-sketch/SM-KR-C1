"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Cpu, Cloud, Code, Building2 } from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "AI & Automation",
    desc: "Chatbots, machine learning models, and predictive analytics.",
  },
  {
    icon: Code,
    title: "Web & Mobile Development",
    desc: "Custom SaaS platforms, responsive apps, and e-commerce solutions.",
  },
  {
    icon: Cloud,
    title: "Cloud Consulting",
    desc: "AWS, Azure, and GCP deployments with scalability in mind.",
  },
  {
    icon: Building2,
    title: "Industry Solutions",
    desc: "Tailored apps for hospitality, healthcare, retail, and finance.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">Our Services</h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Card key={i} className="p-6 hover:shadow-lg transition">
              <CardHeader>
                <s.icon className="w-10 h-10 text-indigo-600 mb-4" />
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
