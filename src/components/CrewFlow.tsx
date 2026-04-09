"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Layout, Image as ImageIcon, ChevronRight } from "lucide-react";

const agents = [
  {
    name: "Researcher",
    role: "Information Scraper",
    icon: Search,
    color: "bg-blue-500",
    description: "Digs deep into destination details, local food, and hidden gems."
  },
  {
    name: "Writer",
    role: "Creative Soul",
    icon: PenTool,
    color: "bg-purple-500",
    description: "Transforms raw facts into an immersive, engaging narrative."
  },
  {
    name: "Editor",
    role: "Quality Control",
    icon: Layout,
    color: "bg-emerald-500",
    description: "Polishes content, adds pro-tips, and builds the packing checklist."
  }
];

export function CrewFlow() {
  return (
    <div className="py-24 max-w-5xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">The AI Multi-Agent Crew</h2>
        <p className="text-gray-400">Discover how our specialized agents collaborate to design your perfect trip.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        {agents.map((agent, index) => (
          <motion.div
            key={agent.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Connection Arrow (hidden on mobile) */}
            {index < agents.length - 1 && (
              <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 z-10">
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </div>
            )}

            <div className="glass p-8 rounded-3xl h-full flex flex-col items-center text-center group hover:border-purple-500/50 transition-all duration-500">
              <div className={`${agent.color} p-4 rounded-2xl mb-6 shadow-lg shadow-${agent.color}/20 group-hover:scale-110 transition-transform duration-500`}>
                <agent.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{agent.name}</h3>
              <p className="text-purple-400 text-sm font-mono uppercase tracking-wider mb-4">{agent.role}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{agent.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
