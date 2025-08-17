// components/Projects.tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Eye } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "SM AI Assistant",
    description: "Advanced AI chatbot with natural language processing, deployed on AWS with real-time analytics.",
    image: "/api/placeholder/400/250",
    technologies: ["React", "Node.js", "OpenAI", "AWS", "MongoDB"],
    category: "AI/ML",
    status: "Live",
    demoUrl: "https://sm-ai-demo.vercel.app",
    githubUrl: "#",
    features: ["Natural Language Processing", "Real-time Chat", "Analytics Dashboard", "Multi-language Support"]
  },
  {
    id: 2,
    title: "Healthcare Management System",
    description: "Complete hospital management solution with patient records, appointment scheduling, and telemedicine.",
    image: "/api/placeholder/400/250",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe", "WebRTC"],
    category: "Healthcare",
    status: "In Development",
    demoUrl: "#",
    githubUrl: "#",
    features: ["Patient Management", "Appointment Booking", "Video Consultations", "Payment Integration"]
  },
  {
    id: 3,
    title: "E-commerce Platform",
    description: "Scalable e-commerce solution with AI-powered recommendations and inventory management.",
    image: "/api/placeholder/400/250",
    technologies: ["React", "Express", "Redis", "Docker", "Kubernetes"],
    category: "E-commerce",
    status: "Live",
    demoUrl: "#",
    githubUrl: "#",
    features: ["AI Recommendations", "Inventory Management", "Payment Gateway", "Admin Dashboard"]
  },
  {
    id: 4,
    title: "Financial Analytics Dashboard",
    description: "Real-time financial data visualization with predictive analytics for investment decisions.",
    image: "/api/placeholder/400/250",
    technologies: ["Vue.js", "Python", "TensorFlow", "D3.js", "FastAPI"],
    category: "Finance",
    status: "Live",
    demoUrl: "#",
    githubUrl: "#",
    features: ["Real-time Data", "Predictive Analytics", "Interactive Charts", "Risk Assessment"]
  },
  {
    id: 5,
    title: "Hotel Booking System",
    description: "Complete hotel management with booking engine, PMS, and guest experience platform.",
    image: "/api/placeholder/400/250",
    technologies: ["Angular", "NestJS", "MySQL", "Redis", "AWS"],
    category: "Hospitality",
    status: "Live",
    demoUrl: "#",
    githubUrl: "#",
    features: ["Online Booking", "Property Management", "Guest Portal", "Revenue Management"]
  },
  {
    id: 6,
    title: "IoT Monitoring Platform",
    description: "Industrial IoT platform for real-time monitoring and predictive maintenance.",
    image: "/api/placeholder/400/250",
    technologies: ["React", "Node.js", "InfluxDB", "Grafana", "MQTT"],
    category: "IoT",
    status: "In Development",
    demoUrl: "#",
    githubUrl: "#",
    features: ["Real-time Monitoring", "Predictive Maintenance", "Alert System", "Data Analytics"]
  }
];

const categories = ["All", "AI/ML", "Healthcare", "E-commerce", "Finance", "Hospitality", "IoT"];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing our expertise across various industries with cutting-edge solutions
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant={project.status === "Live" ? "default" : "secondary"}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="h-4 w-4 mr-1" />
                          Demo
                        </a>
                      </Button>
                      <Button size="sm" variant="secondary" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>

                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Project Modal/Details would go here */}
      </div>
    </section>
  );
}
