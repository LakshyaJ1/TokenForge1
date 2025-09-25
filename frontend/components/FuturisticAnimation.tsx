"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brain, Coins, ArrowRight, Zap, Shield, Rocket, Sparkles, Hexagon, Cpu, Network } from "lucide-react"
import { useState } from "react"

function FuturisticTokenForge() {
  const [activeStep, setActiveStep] = useState(0)
  
  return (
    <div className="relative h-[400px] sm:h-[500px] w-full rounded-2xl overflow-hidden border border-slate-200/50 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 backdrop-blur-sm shadow-2xl">
      {/* Futuristic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      {/* Central Holographic Core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative w-32 h-32"
        >
          <div className="absolute inset-0 rounded-full border-2 border-emerald-400/30"></div>
          <div className="absolute inset-4 rounded-full border border-emerald-300/50"></div>
          <div className="absolute inset-8 rounded-full border border-emerald-200/70"></div>
        </motion.div>
      </div>

      {/* Floating Nodes */}
      <FloatingNodes />
      
      {/* Data Streams */}
      <DataStreams />
      
      {/* Holographic Interface */}
      <HolographicInterface />
      
      {/* Neural Network Connections */}
      <NeuralConnections />
    </div>
  )
}

function FloatingNodes() {
  const nodes = [
    { icon: Brain, color: "from-purple-500 to-pink-500", position: "top-16 left-16", delay: 0 },
    { icon: Coins, color: "from-emerald-500 to-teal-500", position: "top-16 right-16", delay: 0.5 },
    { icon: Zap, color: "from-yellow-500 to-orange-500", position: "bottom-16 left-16", delay: 1 },
    { icon: Shield, color: "from-blue-500 to-cyan-500", position: "bottom-16 right-16", delay: 1.5 },
    { icon: Rocket, color: "from-red-500 to-pink-500", position: "top-1/2 left-8", delay: 2 },
    { icon: Cpu, color: "from-indigo-500 to-purple-500", position: "top-1/2 right-8", delay: 2.5 },
  ]

  return (
    <>
      {nodes.map((node, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{ 
            duration: 2,
            delay: node.delay,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className={`absolute ${node.position} w-16 h-16 rounded-2xl bg-gradient-to-br ${node.color} flex items-center justify-center shadow-lg shadow-emerald-500/20`}
        >
          <node.icon className="w-8 h-8 text-white" />
        </motion.div>
      ))}
    </>
  )
}

function DataStreams() {
  return (
    <div className="absolute inset-0">
      {/* Horizontal streams */}
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent w-full"
      />
      <motion.div
        animate={{ x: ["100%", "-100%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
        className="absolute top-3/4 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-full"
      />
      
      {/* Vertical streams */}
      <motion.div
        animate={{ y: ["-100%", "100%"] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
        className="absolute left-1/4 w-0.5 h-full bg-gradient-to-b from-transparent via-emerald-400 to-transparent"
      />
      <motion.div
        animate={{ y: ["100%", "-100%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 1.5 }}
        className="absolute right-1/4 w-0.5 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
      />
    </div>
  )
}

function HolographicInterface() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative w-48 h-48"
      >
        {/* Central hexagon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Hexagon className="w-16 h-16 text-emerald-400/50" />
        </motion.div>
        
        {/* Orbiting elements */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
            <div className="w-4 h-4 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50"></div>
          </div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2">
            <div className="w-4 h-4 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
          </div>
          <div className="absolute left-0 top-1/2 transform -translate-x-2 -translate-y-1/2">
            <div className="w-4 h-4 bg-purple-400 rounded-full shadow-lg shadow-purple-400/50"></div>
          </div>
          <div className="absolute right-0 top-1/2 transform translate-x-2 -translate-y-1/2">
            <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/50"></div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function NeuralConnections() {
  return (
    <div className="absolute inset-0">
      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        <motion.line
          x1="20%"
          y1="20%"
          x2="80%"
          y2="80%"
          stroke="url(#gradient1)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.line
          x1="80%"
          y1="20%"
          x2="20%"
          y2="80%"
          stroke="url(#gradient2)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
        />
        <motion.line
          x1="50%"
          y1="10%"
          x2="50%"
          y2="90%"
          stroke="url(#gradient3)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1 }}
        />
        
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function TokenForgeEcosystem() {
  return (
    <div className="hidden lg:block">
      <FuturisticTokenForge />
    </div>
  )
}
