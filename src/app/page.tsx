'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Download, ExternalLink, Github, Linkedin, Sparkles, Zap, Target, Palette, Code, Rocket } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('cosmic');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 51, 234, ${particle.opacity})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  const sections = {
    cosmic: {
      title: "Digital Alchemist",
      subtitle: "Transforming Code into Magic",
      icon: Sparkles,
      color: "from-purple-600 to-pink-600"
    },
    quantum: {
      title: "Quantum Developer",
      subtitle: "Building Realities Beyond Imagination",
      icon: Zap,
      color: "from-blue-600 to-cyan-600"
    },
    nexus: {
      title: "Creative Technologist",
      subtitle: "Where Art Meets Algorithm",
      icon: Palette,
      color: "from-green-600 to-teal-600"
    }
  };

  const skills = [
    { name: "Reality Bending", icon: Target, level: 95, color: "bg-purple-500" },
    { name: "Code Weaving", icon: Code, level: 88, color: "bg-blue-500" },
    { name: "Innovation Crafting", icon: Rocket, level: 92, color: "bg-green-500" },
    { name: "Digital Alchemy", icon: Sparkles, level: 90, color: "bg-pink-500" }
  ];

  const projects = [
    {
      title: "Neural Dreamscapes",
      description: "AI-powered immersive reality generator",
      tech: ["TensorFlow", "WebGL", "Neural Networks"],
      status: "Reality Shifting",
      color: "bg-gradient-to-br from-purple-600 to-pink-600"
    },
    {
      title: "Quantum Interface",
      description: "Next-gen interaction beyond touch and voice",
      tech: ["Quantum Computing", "AR/VR", "Haptic Feedback"],
      status: "Dimension Breaking",
      color: "bg-gradient-to-br from-blue-600 to-cyan-600"
    },
    {
      title: "Bio-Digital Fusion",
      description: "Merging organic life with digital consciousness",
      tech: ["Biotech", "AI", "Nanotechnology"],
      status: "Life Redefining",
      color: "bg-gradient-to-br from-green-600 to-teal-600"
    }
  ];

  const currentSection = sections[activeSection as keyof typeof sections];
  const IconComponent = currentSection.icon;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      
      {/* Floating Navigation Orbs */}
      <div className="fixed top-8 right-8 z-50 flex flex-col gap-4">
        {Object.keys(sections).map((key) => (
          <button
            key={key}
            onClick={() => setActiveSection(key)}
            className={`w-16 h-16 rounded-full border-2 transition-all duration-300 ${
              activeSection === key 
                ? 'border-purple-500 shadow-lg shadow-purple-500/50' 
                : 'border-gray-600 hover:border-purple-400'
            }`}
            style={{
              background: `radial-gradient(circle at 30% 30%, ${activeSection === key ? '#9333ea' : '#374151'}, transparent)`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section with Morphing Background */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div 
            className="text-center max-w-4xl mx-auto"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="mb-8 relative">
              <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${currentSection.color} p-1 transition-all duration-500 ${
                isHovering ? 'scale-110 rotate-12' : ''
              }`}>
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <IconComponent className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-400 rounded-full animate-ping" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              {currentSection.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12">
              {currentSection.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 rounded-full px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-5 h-5 mr-2" />
                Enter My Dimension
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white rounded-full px-8 py-4 text-lg transition-all duration-300"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Reality
              </Button>
            </div>
          </div>
        </section>

        {/* Skills Matrix */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Power Matrix
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skill, index) => {
                const SkillIcon = skill.icon;
                return (
                  <Card key={index} className="bg-black/50 border-purple-500/30 backdrop-blur-sm hover:border-purple-500 transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className={`w-12 h-12 rounded-full ${skill.color} flex items-center justify-center mr-4`}>
                          <SkillIcon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold">{skill.name}</h3>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Power Level</span>
                          <span>{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${skill.color} transition-all duration-1000`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Hologram Display */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Reality Projects
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className="group relative"
                >
                  <div className={`absolute inset-0 ${project.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300`} />
                  <Card className="relative bg-black/70 border-gray-600 backdrop-blur-sm hover:border-white transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-2">
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <div className={`w-full h-40 ${project.color} rounded-lg mb-4 flex items-center justify-center`}>
                          <div className="text-center">
                            <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-2">
                              <Rocket className="w-8 h-8 text-white" />
                            </div>
                            <p className="text-sm font-medium">Hologram Active</p>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-gray-300 mb-4">{project.description}</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-400 font-medium">
                          {project.status}
                        </span>
                        <Button variant="outline" size="sm" className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Access
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Portal */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
              Communication Portal
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-black/50 border-green-500/30 backdrop-blur-sm hover:border-green-500 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Quantum Email</h3>
                  <p className="text-gray-300 mb-4">Mohammadosama@quantum-reality.com</p>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Open Communication Channel
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-black/50 border-blue-500/30 backdrop-blur-sm hover:border-blue-500 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Dimensional Phone</h3>
                  <p className="text-gray-300 mb-4">7319976851</p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Connect Across Realities
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            <div className="mb-12">
              <h3 className="text-2xl font-semibold mb-6">Reality Network Links</h3>
              <div className="flex justify-center gap-6">
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white">
                  <Github className="w-8 h-8" />
                </Button>
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white">
                  <Linkedin className="w-8 h-8" />
                </Button>
                <Button variant="outline" size="icon" className="w-16 h-16 rounded-full border-green-500 text-green-400 hover:bg-green-500 hover:text-white">
                  <Mail className="w-8 h-8" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Futuristic Footer */}
        <footer className="py-12 px-4 border-t border-gray-800">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-pink-600 p-1 mb-4">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">Digital Alchemy Studios</h3>
                <p className="text-gray-400">Crafting Realities Beyond Imagination</p>
              </div>
              
              <div className="flex justify-center gap-8 mb-8">
                <Button variant="link" className="text-gray-400 hover:text-white">
                  Privacy Protocol
                </Button>
                <Button variant="link" className="text-gray-400 hover:text-white">
                  Terms of Reality
                </Button>
                <Button variant="link" className="text-gray-400 hover:text-white">
                  Dimensional Map
                </Button>
              </div>
              
              <p className="text-gray-500">
                © 2025 Digital Alchemy Studios. All realities reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Interactive Cursor Effect */}
      <div 
        className="fixed w-8 h-8 rounded-full border-2 border-purple-500 pointer-events-none z-50 transition-all duration-100 ease-out"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          transform: isHovering ? 'scale(2)' : 'scale(1)',
          opacity: isHovering ? 0.8 : 0.4
        }}
      />
    </div>
  );
}