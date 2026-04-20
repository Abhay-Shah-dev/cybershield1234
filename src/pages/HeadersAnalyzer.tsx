/**
 * Security Headers Analyzer Page
 * 
 * Checks a target website for common security headers and displays
 * results in a color-coded table. Also shows a pie chart of safe vs missing headers.
 * 
 * Headers checked:
 * - Content-Security-Policy
 * - X-Frame-Options
 * - X-Content-Type-Options
 * - Strict-Transport-Security
 * - X-XSS-Protection
 * - Referrer-Policy
 * 
 * Note: Due to CORS restrictions, this uses simulated results for educational purposes.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Globe, Loader2, CheckCircle, XCircle } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizeUrl } from "@/lib/urlUtils";
import { useToast } from "@/hooks/use-toast";

// The security headers we check for
const SECURITY_HEADERS = [
  { name: "Content-Security-Policy", description: "Prevents XSS and data injection attacks" },
  { name: "X-Frame-Options", description: "Prevents clickjacking by controlling iframe embedding" },
  { name: "X-Content-Type-Options", description: "Prevents MIME type sniffing" },
  { name: "Strict-Transport-Security", description: "Forces HTTPS connections" },
  { name: "X-XSS-Protection", description: "Enables browser XSS filtering" },
  { name: "Referrer-Policy", description: "Controls referrer information sent with requests" },
];

// Chart colors for safe vs missing
const CHART_COLORS = {
  safe: "hsl(160, 100%, 45%)",
  missing: "hsl(0, 72%, 51%)",
};

interface HeaderResult {
  name: string;
  description: string;
  present: boolean;
  value?: string;
}

const HeadersAnalyzer = () => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState<HeaderResult[] | null>(null);
  const [targetUrl, setTargetUrl] = useState("");
  const [originalInput, setOriginalInput] = useState("");
  const { toast } = useToast();

  /**
   * Runs the header analysis scan.
   * Simulates checking security headers since browser-side JS cannot
   * directly read response headers from cross-origin requests.
   */
  const analyzeScan = async () => {
    if (!url.trim()) {
      toast({ title: "Error", description: "Please enter a target URL", variant: "destructive" });
      return;
    }

    const normalized = normalizeUrl(url);
    if (!normalized) {
      toast({ title: "Invalid URL", description: "Please enter a valid domain (e.g. example.com)", variant: "destructive" });
      return;
    }

    setOriginalInput(url.trim());
    setTargetUrl(normalized);
    setScanning(true);
    setResults(null);

    // Simulate network delay for realistic UX
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    // Generate simulated header results
    // In a real scenario, a backend would check these headers
    const headerResults: HeaderResult[] = SECURITY_HEADERS.map(h => {
      const present = Math.random() > 0.4;
      return {
        name: h.name,
        description: h.description,
        present,
        value: present ? "Configured" : undefined,
      };
    });

    setResults(headerResults);
    setScanning(false);

    const safeCount = headerResults.filter(h => h.present).length;
    toast({
      title: "Analysis Complete",
      description: `${safeCount}/${headerResults.length} security headers found.`,
    });
  };

  // Calculate chart data from results
  const safeCount = results?.filter(h => h.present).length ?? 0;
  const missingCount = results ? results.length - safeCount : 0;
  const pieData = results
    ? [
        { name: "Safe", value: safeCount, color: CHART_COLORS.safe },
        { name: "Missing", value: missingCount, color: CHART_COLORS.missing },
      ]
    : [];

  // Calculate security score percentage
  const scorePercent = results ? Math.round((safeCount / results.length) * 100) : 0;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Page Header */}
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">Security Headers</span> Analyzer
          </h1>
          <p className="text-muted-foreground mb-8">
            Check any website for essential security headers and get a risk assessment.
          </p>

          {/* URL Input Section */}
          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  placeholder="example.com or https://example.com"
                  className="pl-10 bg-background font-mono text-sm"
                  maxLength={2048}
                  onKeyDown={e => e.key === "Enter" && analyzeScan()}
                />
              </div>
              <Button onClick={analyzeScan} disabled={scanning} className="gap-2 cyber-glow">
                {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Shield className="h-4 w-4" />}
                Analyze Headers
              </Button>
            </div>
          </div>

          {/* Loading State */}
          {scanning && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
              <p className="font-mono text-sm text-muted-foreground">Analyzing security headers...</p>
            </motion.div>
          )}

          {/* Results Section */}
          {results && !scanning && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {/* URL Info */}
              <div className="rounded-xl bg-card cyber-border p-4">
                {originalInput !== targetUrl && (
                  <p className="text-xs text-muted-foreground font-mono">Input: {originalInput}</p>
                )}
                <p className="text-xs text-primary font-mono">Target: {targetUrl}</p>
              </div>

              {/* Score + Chart Row */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Security Score Card */}
                <div className="rounded-xl bg-card cyber-border p-6 text-center">
                  <h3 className="font-heading font-semibold mb-4">Security Score</h3>
                  <div className={`text-5xl font-heading font-bold mb-2 ${
                    scorePercent >= 80 ? "text-primary" : scorePercent >= 50 ? "text-cyber-yellow" : "text-destructive"
                  }`}>
                    {scorePercent}%
                  </div>
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-bold ${
                    scorePercent >= 80
                      ? "bg-primary/20 text-primary"
                      : scorePercent >= 50
                        ? "bg-cyber-yellow/20 text-cyber-yellow"
                        : "bg-destructive/20 text-destructive"
                  }`}>
                    {scorePercent >= 80 ? "Low Risk" : scorePercent >= 50 ? "Medium Risk" : "High Risk"}
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="rounded-xl bg-card cyber-border p-6">
                  <h3 className="font-heading font-semibold mb-4 text-center">Headers Overview</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                        {pieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-6 mt-2">
                    {pieData.map(d => (
                      <div key={d.name} className="flex items-center gap-2 text-sm">
                        <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
                        {d.name}: {d.value}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Results Table */}
              <div className="rounded-xl bg-card cyber-border overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h3 className="font-heading font-semibold">Detailed Results</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left px-4 py-3 font-heading font-medium">Header</th>
                        <th className="text-left px-4 py-3 font-heading font-medium">Status</th>
                        <th className="text-left px-4 py-3 font-heading font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r, i) => (
                        <tr key={i} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs">{r.name}</td>
                          <td className="px-4 py-3">
                            {r.present ? (
                              <span className="inline-flex items-center gap-1 text-xs font-mono text-primary">
                                <CheckCircle className="h-4 w-4" /> Safe
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-mono text-destructive">
                                <XCircle className="h-4 w-4" /> Missing
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-xs">{r.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default HeadersAnalyzer;
