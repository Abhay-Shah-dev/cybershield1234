/**
 * Home Page (Index)
 * 
 * Landing page with a hero section introducing the application
 * and feature cards linking to each major section.
 * Includes the project title and a brief description.
 */
import { Link } from "react-router-dom";
import { Shield, Search, Lock, BarChart3, FileText, Globe, Key, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// Feature cards displayed on the home page
const features = [
  { icon: Shield, title: "Security Headers Analyzer", desc: "Check websites for CSP, HSTS, X-Frame-Options, and more security headers.", link: "/headers" },
  { icon: Globe, title: "Web Tools Dashboard", desc: "DNS lookup, WHOIS, HTTP status checker, robots.txt, meta tags, and SSL verification.", link: "/web-tools" },
  { icon: Search, title: "Penetration Testing Scanner", desc: "Scan targets for open ports, missing headers, and known vulnerabilities.", link: "/scanner" },
  { icon: Key, title: "Brute Force Awareness", desc: "Password strength checker and brute force login simulation with IP blocking.", link: "/brute-force" },
  { icon: BarChart3, title: "Reports & Analytics", desc: "Real-time charts, statistics, and downloadable PDF security reports.", link: "/reports" },
  { icon: BookOpen, title: "About & Disclaimer", desc: "Learn about the project, technologies used, and ethical usage guidelines.", link: "/about" },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 scanline pointer-events-none" />
        <div className="absolute inset-0 cyber-gradient" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          {/* Shield Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl cyber-border cyber-glow bg-card"
          >
            <Shield className="h-10 w-10 text-primary" />
          </motion.div>

          {/* Title */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <span className="text-primary text-glow-green">Web Penetration Testing</span>
            <br />
            <span className="text-foreground">& Brute Force Detection</span>
          </h1>

          {/* Description */}
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            A comprehensive cybersecurity platform for educational security analysis,
            vulnerability scanning, and brute force awareness.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="cyber-glow font-heading font-semibold">
              <Link to="/headers">Analyze Headers</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="cyber-border font-heading">
              <Link to="/web-tools">Web Tools</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="cyber-border font-heading">
              <Link to="/reports">View Reports</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="font-heading text-3xl font-bold text-center mb-12">
            Core <span className="text-primary">Features</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={f.link}
                  className="group block rounded-xl p-6 bg-card cyber-border transition-all hover:cyber-glow h-full"
                >
                  <f.icon className="h-8 w-8 text-primary mb-4 transition-transform group-hover:scale-110" />
                  <h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="rounded-xl bg-destructive/10 cyber-border border-destructive/30 p-6 text-center">
            <p className="text-sm text-muted-foreground">
              ⚠️ <strong>Educational Use Only</strong> — This tool is intended for authorized security testing
              and learning purposes. Unauthorized scanning is prohibited.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
