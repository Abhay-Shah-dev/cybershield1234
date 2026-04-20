import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Globe, Shield, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/StatusBadge";
import { cyberStore, type ScanReport } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

const Scanner = () => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [report, setReport] = useState<ScanReport | null>(null);
  const [originalUrl, setOriginalUrl] = useState("");
  const { toast } = useToast();

  const normalizeUrl = (input: string): string | null => {
    let trimmed = input.trim();
    if (!trimmed) return null;
    // Remove leading/trailing quotes or angle brackets
    trimmed = trimmed.replace(/^["'<]+|["'>]+$/g, '');
    // Add scheme if missing
    if (!/^https?:\/\//i.test(trimmed)) {
      trimmed = 'https://' + trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (!['http:', 'https:'].includes(parsed.protocol)) return null;
      // Basic domain validation
      if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(parsed.hostname)) return null;
      return parsed.href;
    } catch {
      return null;
    }
  };

  const runScan = async (type: 'port' | 'header' | 'vulnerability') => {
    if (!url.trim()) {
      toast({ title: "Error", description: "Please enter a target URL", variant: "destructive" });
      return;
    }
    const normalized = normalizeUrl(url);
    if (!normalized) {
      toast({ title: "Invalid URL", description: "Please enter a valid domain (e.g. example.com or https://example.com)", variant: "destructive" });
      return;
    }

    setOriginalUrl(url.trim());
    setScanning(true);
    setReport(null);
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
    const result = cyberStore.runScan(normalized, type);
    setReport(result);
    setScanning(false);
    toast({ title: "Scan Complete", description: `${type} scan finished with ${result.findings.length} findings.` });
  };

  const typeLabels = { port: "Port Scanning", header: "Security Headers", vulnerability: "Vulnerability Scan" };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">Penetration</span> Testing Scanner
          </h1>
          <p className="text-muted-foreground mb-8">Enter a target URL and select a scan type to begin analysis.</p>

          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="pl-10 bg-background font-mono text-sm"
                  maxLength={2048}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button onClick={() => runScan('port')} disabled={scanning} className="gap-2 cyber-glow">
                {scanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Port Scan
              </Button>
              <Button onClick={() => runScan('header')} disabled={scanning} variant="outline" className="gap-2 cyber-border">
                <Shield className="h-4 w-4" />
                Header Analysis
              </Button>
              <Button onClick={() => runScan('vulnerability')} disabled={scanning} variant="outline" className="gap-2 cyber-border">
                <AlertTriangle className="h-4 w-4" />
                Vulnerability Scan
              </Button>
            </div>
          </div>

          {scanning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
              <p className="font-mono text-sm text-muted-foreground">Scanning target...</p>
            </motion.div>
          )}

          {report && !scanning && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="rounded-xl bg-card cyber-border overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <p className="font-heading font-semibold">{typeLabels[report.type]}</p>
                    {originalUrl !== report.url && (
                      <p className="text-xs text-muted-foreground font-mono">Input: {originalUrl}</p>
                    )}
                    <p className="text-xs text-primary font-mono">Target: {report.url}</p>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    {report.timestamp.toLocaleString()}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-secondary/50">
                        <th className="text-left px-4 py-3 font-heading font-medium">Finding</th>
                        <th className="text-left px-4 py-3 font-heading font-medium">Status</th>
                        <th className="text-left px-4 py-3 font-heading font-medium">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.findings.map((f, i) => (
                        <tr key={i} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs">{f.name}</td>
                          <td className="px-4 py-3"><StatusBadge status={f.status} /></td>
                          <td className="px-4 py-3 text-muted-foreground text-xs">{f.details}</td>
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

export default Scanner;
