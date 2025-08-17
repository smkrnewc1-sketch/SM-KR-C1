"use client";

import { Building, Stethoscope, ShoppingBag, Banknote } from "lucide-react";

const industries = [
  { icon: Building, name: "Hospitality", desc: "Booking systems & guest apps." },
  { icon: Stethoscope, name: "Healthcare", desc: "AI assistants & portals." },
  { icon: ShoppingBag, name: "Retail", desc: "E-commerce & recommendation engines." },
  { icon: Banknote, name: "Finance", desc: "Fintech apps & fraud detection." },
];

export function Industries() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold">Industries We Serve</h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
            >
              <ind.icon className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-xl">{ind.name}</h3>
              <p className="text-gray-500 mt-2">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
