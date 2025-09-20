// components/About.tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Award, Zap } from "lucide-react";

export function About() {
  const stats = [
    { icon: Users, label: "Happy Clients", value: "50+", color: "text-blue-500" },
    { icon: Award, label: "Projects Completed", value: "100+", color: "text-green-500" },
    { icon: Zap, label: "Years Experience", value: "5+", color: "text-purple-500" },
    { icon: MapPin, label: "Countries", value: "2", color: "text-orange-500" },
  ];

  const timeline = [
    {
      year: "2019",
      title: "Started Journey",
      description: "Began as a software developer in India, focusing on web development and AI solutions."
    },
    {
      year: "2021",
      title: "Moved to UK",
      description: "Relocated to the UK to work with international clients and expand technical expertise."
    },
    {
      year: "2022",
      title: "SM AI Application",
      description: "Developed and deployed the flagship SM AI Assistant application on cloud platforms."
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Established SM Global AI Solutions serving clients across UK, India, and beyond."
    },
    {
      year: "2024",
      title: "Company Formation",
      description: "Preparing for ILR and establishing formal company structure in both UK and India."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About SM Global AI Solutions</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bridging innovation between UK and India, we deliver cutting-edge AI and digital solutions 
            that transform businesses globally.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Started as a passionate software developer in India, I specialized in creating 
                innovative AI solutions and web applications. The journey led me to the UK, 
                where I&apos;ve been working with international clients and expanding my expertise.
              </p>
              <p>
                With the SM AI Application successfully deployed on cloud platforms and serving 
                real users, we&apos;re now ready to scale globally. As I prepare for my ILR in the 
                next 2 years, we&apos;re establishing SM Global AI Solutions to serve clients across 
                both UK and India.
              </p>
              <p>
                Our mission is to bridge the gap between cutting-edge technology and practical 
                business solutions, delivering value that transforms how companies operate in 
                the digital age.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-6">
              {["AI/ML", "Cloud Computing", "Full-Stack Development", "DevOps", "UI/UX Design"].map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-6">
              <h4 className="text-xl font-semibold mb-4">Our Journey</h4>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {item.year.slice(-2)}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold">{item.title}</h5>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
