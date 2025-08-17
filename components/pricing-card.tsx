"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

interface PricingCardProps {
  tier: string;
  price: string;
  features: string[];
  highlight?: boolean;
}

export function PricingCard({ tier, price, features, highlight }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card
        className={`relative rounded-2xl border ${
          highlight
            ? "bg-white text-black shadow-xl scale-105"
            : "bg-black/20 text-white border-white/10"
        } transition hover:scale-105`}
      >
        <CardHeader>
          <CardTitle className="text-2xl font-bold">{tier}</CardTitle>
          <p className="mt-2 text-4xl font-extrabold">{price}</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 mt-6">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <button
            className={`mt-8 w-full rounded-full px-6 py-3 font-medium transition ${
              highlight
                ? "bg-black text-white hover:bg-gray-800"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            Choose {tier}
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
