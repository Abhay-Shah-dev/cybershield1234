/**
 * About Page
 * 
 * Provides information about the project, its educational purpose,
 * and includes a required ethical disclaimer about unauthorized scanning.
 * 
 * Also lists the technologies used and features of the application.
 */
import { motion } from "framer-motion";
import { Shield, Code, BookOpen, AlertTriangle, Globe, Lock, BarChart3, FileText } from "lucide-react";

// Features list for the "What's Included" section
const features = [
  { icon: Shield, title: "Security Headers Analyzer", desc: "Check websites for essential security headers like CSP, HSTS, and X-Frame-Options." },
  { icon: Globe, title: "Web Tools Dashboard", desc: "DNS lookup, WHOIS, HTTP status, robots.txt, meta tags, and SSL checking." },
  { icon: Lock, title: "Brute Force Awareness", desc: "Password strength checker and brute force login simulation with IP blocking." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time charts showing login attempts, blocked IPs, and scan trends." },
  { icon: FileText, title: "PDF Reports", desc: "Generate and download comprehensive security assessment reports." },
  { icon: Code, title: "Frontend Only", desc: "Built entirely with React, Tailwind CSS, and JavaScript — no backend required." },
];

// Technologies used in the project
const techStack = [
  "React 18", "TypeScript", "Tailwind CSS", "Framer Motion",
  "Recharts", "jsPDF", "Lucide Icons", "Vite",
];

const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Page Header */}
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">About</span> This Project
          </h1>
          <p className="text-muted-foreground mb-8">
            An educational cybersecurity web application for learning and university submission.
          </p>

          {/* Ethical Disclaimer - IMPORTANT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl bg-destructive/10 cyber-border border-destructive/30 p-6 mb-8"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-heading font-bold text-destructive mb-2">⚠️ Ethical Disclaimer</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This application is developed strictly for <strong>educational and authorized security testing</strong> purposes only.
                  Unauthorized scanning, penetration testing, or any form of security assessment on systems you do not own or
                  have explicit permission to test is <strong>illegal and unethical</strong>. Always obtain proper authorization
                  before conducting any security testing. The developers of this application are not responsible for any misuse.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Project Description */}
          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="font-heading font-semibold text-lg">Project Overview</h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              <strong>Web Penetration Testing and Brute Force Detection</strong> is a comprehensive, frontend-only
              cybersecurity web application built for university coursework and educational demonstrations. It provides
              hands-on experience with common security concepts including header analysis, DNS resolution, password
              strength assessment, and brute force attack detection.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The application uses simulated data and public APIs to demonstrate security concepts without requiring
              any backend infrastructure. This makes it ideal for student projects where simplicity and portability
              are important.
            </p>
          </div>

          {/* Features Grid */}
          <h2 className="font-heading text-xl font-bold mb-4">What's Included</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl bg-card cyber-border p-4"
              >
                <f.icon className="h-5 w-5 text-primary mb-2" />
                <h3 className="font-heading font-semibold text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="rounded-xl bg-card cyber-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <Code className="h-5 w-5 text-primary" />
              <h2 className="font-heading font-semibold text-lg">Technology Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {techStack.map(tech => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-mono font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
