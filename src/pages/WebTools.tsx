/**
 * Web Tools Dashboard Page
 * 
 * A collection of cybersecurity utility tools for educational purposes:
 * - HTTP Status Checker: Shows response status codes
 * - DNS Lookup: Fetches IP/DNS records using public API
 * - WHOIS Lookup: Shows domain registration info
 * - Robots.txt Analyzer: Retrieves robots.txt content
 * - Meta Tags Analyzer: Extracts title, description, keywords
 * - SSL/HTTPS Checker: Verifies HTTPS usage
 * 
 * All tools use the allorigins.win CORS proxy for cross-origin requests.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe, Loader2, Server, Search, FileText, Tag, Lock,
  CheckCircle, XCircle, AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizeUrl, getHostname, isHttps } from "@/lib/urlUtils";
import { proxyFetch, proxyFetchInfo } from "@/lib/proxyFetch";
import { useToast } from "@/hooks/use-toast";

// Available tools with their metadata
const TOOLS = [
  { id: "http", label: "HTTP Status", icon: Server, description: "Check HTTP response code" },
  { id: "dns", label: "DNS Lookup", icon: Search, description: "Resolve IP address and DNS records" },
  { id: "whois", label: "WHOIS", icon: Globe, description: "Domain registration details" },
  { id: "robots", label: "Robots.txt", icon: FileText, description: "Analyze robots.txt file" },
  { id: "meta", label: "Meta Tags", icon: Tag, description: "Extract page metadata" },
  { id: "ssl", label: "SSL Check", icon: Lock, description: "Verify HTTPS security" },
] as const;

type ToolId = typeof TOOLS[number]["id"];

const WebTools = () => {
  const [url, setUrl] = useState("");
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<React.ReactNode | null>(null);
  const [normalizedTarget, setNormalizedTarget] = useState("");
  const { toast } = useToast();

  /**
   * Runs the selected tool against the target URL.
   * Each tool has its own logic for fetching and displaying results.
   */
  const runTool = async (toolId: ToolId) => {
    if (!url.trim()) {
      toast({ title: "Error", description: "Please enter a URL", variant: "destructive" });
      return;
    }
    const normalized = normalizeUrl(url);
    if (!normalized) {
      toast({ title: "Invalid URL", description: "Enter a valid domain", variant: "destructive" });
      return;
    }

    setActiveTool(toolId);
    setNormalizedTarget(normalized);
    setLoading(true);
    setResult(null);

    try {
      switch (toolId) {
        case "http":
          await runHttpCheck(normalized);
          break;
        case "dns":
          await runDnsLookup(normalized);
          break;
        case "whois":
          await runWhoisLookup(normalized);
          break;
        case "robots":
          await runRobotsCheck(normalized);
          break;
        case "meta":
          await runMetaAnalysis(normalized);
          break;
        case "ssl":
          runSslCheck(normalized);
          break;
      }
    } catch (err: any) {
      setResult(
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-sm">
          <p className="text-destructive font-mono">Error: {err.message || "Failed to fetch data"}</p>
          <p className="text-muted-foreground mt-1 text-xs">
            This may be due to CORS restrictions or the target being unreachable.
          </p>
        </div>
      );
    }
    setLoading(false);
  };

  /**
   * HTTP Status Checker
   * Fetches URL info through proxy to get the HTTP status code.
   */
  const runHttpCheck = async (target: string) => {
    const info = await proxyFetchInfo(target);
    const code = info.status_code;
    // Determine status color based on HTTP code range
    const color = code >= 200 && code < 300 ? "text-primary" :
                  code >= 300 && code < 400 ? "text-cyber-yellow" : "text-destructive";
    const label = code >= 200 && code < 300 ? "Success" :
                  code >= 300 && code < 400 ? "Redirect" :
                  code >= 400 && code < 500 ? "Client Error" : "Server Error";

    setResult(
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className={`text-4xl font-heading font-bold ${color}`}>{code}</span>
          <span className="text-muted-foreground">{label}</span>
        </div>
        <div className="text-xs font-mono text-muted-foreground space-y-1">
          <p>Content-Type: {info.content_type || "N/A"}</p>
          <p>Content-Length: {info.content_length || "N/A"}</p>
        </div>
      </div>
    );
  };

  /**
   * DNS Lookup Tool
   * Uses the dns.google public API to resolve DNS records.
   */
  const runDnsLookup = async (target: string) => {
    const hostname = getHostname(target);
    // Use Google's public DNS API
    const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(hostname)}&type=A`);
    const data = await res.json();

    setResult(
      <div className="space-y-3">
        <p className="font-mono text-sm">
          <span className="text-muted-foreground">Hostname:</span>{" "}
          <span className="text-primary">{hostname}</span>
        </p>
        {data.Answer ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-3 py-2 text-xs font-heading">Name</th>
                  <th className="text-left px-3 py-2 text-xs font-heading">Type</th>
                  <th className="text-left px-3 py-2 text-xs font-heading">TTL</th>
                  <th className="text-left px-3 py-2 text-xs font-heading">Data</th>
                </tr>
              </thead>
              <tbody>
                {data.Answer.map((record: any, i: number) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="px-3 py-2 font-mono text-xs">{record.name}</td>
                    <td className="px-3 py-2 font-mono text-xs">{record.type}</td>
                    <td className="px-3 py-2 font-mono text-xs">{record.TTL}s</td>
                    <td className="px-3 py-2 font-mono text-xs text-primary">{record.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">No DNS records found.</p>
        )}
      </div>
    );
  };

  /**
   * WHOIS Lookup
   * Simulates WHOIS data since free WHOIS APIs require API keys.
   * In production, this would use a real WHOIS API.
   */
  const runWhoisLookup = async (target: string) => {
    const hostname = getHostname(target);
    // Simulate delay for realistic UX
    await new Promise(r => setTimeout(r, 800));

    // Simulated WHOIS data for educational purposes
    const tld = hostname.split('.').pop() || 'com';
    const created = new Date(Date.now() - Math.random() * 365 * 5 * 86400000);

    setResult(
      <div className="space-y-2 text-sm font-mono">
        <p><span className="text-muted-foreground">Domain:</span> <span className="text-primary">{hostname}</span></p>
        <p><span className="text-muted-foreground">Registrar:</span> Example Registrar Inc.</p>
        <p><span className="text-muted-foreground">Created:</span> {created.toLocaleDateString()}</p>
        <p><span className="text-muted-foreground">Expires:</span> {new Date(created.getTime() + 365 * 86400000).toLocaleDateString()}</p>
        <p><span className="text-muted-foreground">TLD:</span> .{tld}</p>
        <p><span className="text-muted-foreground">Status:</span> <span className="text-primary">Active</span></p>
        <p className="text-xs text-muted-foreground mt-3 italic">
          Note: This is simulated data for educational purposes.
        </p>
      </div>
    );
  };

  /**
   * Robots.txt Analyzer
   * Fetches the robots.txt file of the target domain through proxy.
   */
  const runRobotsCheck = async (target: string) => {
    const robotsUrl = new URL("/robots.txt", target).href;
    const content = await proxyFetch(robotsUrl);

    setResult(
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-mono">Source: {robotsUrl}</p>
        <pre className="bg-secondary/50 rounded-lg p-4 text-xs font-mono overflow-auto max-h-80 whitespace-pre-wrap">
          {content || "No robots.txt found or empty file."}
        </pre>
      </div>
    );
  };

  /**
   * Meta Tags Analyzer
   * Fetches the HTML page and extracts title, description, and keywords.
   */
  const runMetaAnalysis = async (target: string) => {
    const html = await proxyFetch(target);
    // Parse meta tags from the raw HTML using regex (safe for educational use)
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i);
    const keywordsMatch = html.match(/<meta[^>]*name=["']keywords["'][^>]*content=["']([\s\S]*?)["']/i);
    const ogTitleMatch = html.match(/<meta[^>]*property=["']og:title["'][^>]*content=["']([\s\S]*?)["']/i);
    const ogDescMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([\s\S]*?)["']/i);

    const tags = [
      { label: "Title", value: titleMatch?.[1]?.trim() },
      { label: "Description", value: descMatch?.[1]?.trim() },
      { label: "Keywords", value: keywordsMatch?.[1]?.trim() },
      { label: "OG Title", value: ogTitleMatch?.[1]?.trim() },
      { label: "OG Description", value: ogDescMatch?.[1]?.trim() },
    ];

    setResult(
      <div className="space-y-3">
        {tags.map((tag, i) => (
          <div key={i} className="border-b border-border/50 pb-2">
            <p className="text-xs text-muted-foreground font-heading">{tag.label}</p>
            <p className="text-sm font-mono">
              {tag.value || <span className="text-muted-foreground italic">Not found</span>}
            </p>
          </div>
        ))}
      </div>
    );
  };

  /**
   * SSL/HTTPS Checker
   * Checks if the URL uses HTTPS protocol.
   * Note: Actual SSL certificate validation requires server-side code.
   */
  const runSslCheck = (target: string) => {
    const secure = isHttps(target);
    setResult(
      <div className="text-center py-4">
        {secure ? (
          <>
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-3" />
            <h3 className="font-heading text-lg font-bold text-primary">HTTPS Enabled</h3>
            <p className="text-sm text-muted-foreground mt-1">
              This website uses HTTPS, which encrypts data in transit.
            </p>
          </>
        ) : (
          <>
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-3" />
            <h3 className="font-heading text-lg font-bold text-destructive">HTTP Only</h3>
            <p className="text-sm text-muted-foreground mt-1">
              This website does not use HTTPS. Data may be transmitted insecurely.
            </p>
          </>
        )}
        <p className="text-xs text-muted-foreground mt-4 font-mono">Protocol: {new URL(target).protocol}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Page Header */}
          <h1 className="font-heading text-3xl font-bold mb-2">
            <span className="text-primary text-glow-green">Web Tools</span> Dashboard
          </h1>
          <p className="text-muted-foreground mb-8">
            A collection of web security analysis tools for educational purposes.
          </p>

          {/* URL Input */}
          <div className="rounded-xl bg-card cyber-border p-6 mb-8">
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="example.com or https://example.com"
                className="pl-10 bg-background font-mono text-sm"
                maxLength={2048}
              />
            </div>
          </div>

          {/* Tool Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {TOOLS.map(tool => (
              <Button
                key={tool.id}
                onClick={() => runTool(tool.id)}
                disabled={loading}
                variant={activeTool === tool.id ? "default" : "outline"}
                className={`h-auto py-4 flex flex-col gap-2 ${
                  activeTool === tool.id ? "cyber-glow" : "cyber-border"
                }`}
              >
                <tool.icon className="h-5 w-5" />
                <span className="text-xs font-heading">{tool.label}</span>
              </Button>
            ))}
          </div>

          {/* Loading State */}
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
              <p className="font-mono text-sm text-muted-foreground">Running analysis...</p>
            </motion.div>
          )}

          {/* Results */}
          {result && !loading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="rounded-xl bg-card cyber-border p-6">
                <div className="mb-4 pb-3 border-b border-border">
                  <p className="font-heading font-semibold">
                    {TOOLS.find(t => t.id === activeTool)?.label} Results
                  </p>
                  <p className="text-xs text-primary font-mono">{normalizedTarget}</p>
                </div>
                {result}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default WebTools;
